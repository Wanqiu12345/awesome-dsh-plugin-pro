#!/usr/bin/env node
// Collect weekly download counts from both npmjs.org and registry.npmmirror.com
// for all npm packages referenced in data/packages.json (and data/dsh-market-index.json).
// Output: data/npm-downloads.json — consumed by safe-market-catalog.mjs for V4 `dw`/`dm`.
import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { setTimeout as delay } from 'node:timers/promises'

const NPM_PACKAGE_PATTERN = /^(@[a-z0-9._-]+\/[a-z0-9._-]+|[a-z0-9][a-z0-9._-]*)(?:@[^\s]+)?$/
const ISO_DAY_PATTERN = /^\d{4}-\d{2}-\d{2}$/
const DAY_MS = 86_400_000
const DEFAULT_CARRY_FORWARD_DAYS = 7

/** Extract a normalized npm package name from a `packages.json` source or install spec, or null. */
export function extractNpmPackageName(spec) {
  if (typeof spec !== 'string') return null
  const trimmed = spec.trim()
  if (trimmed === '') return null
  const withoutPrefix = trimmed.startsWith('npm:') ? trimmed.slice(4).trim() : trimmed
  if (
    withoutPrefix.startsWith('http://') ||
    withoutPrefix.startsWith('https://') ||
    withoutPrefix.startsWith('github:') ||
    withoutPrefix.startsWith('git+') ||
    withoutPrefix.startsWith('file:')
  ) {
    return null
  }
  const match = NPM_PACKAGE_PATTERN.exec(withoutPrefix)
  return match ? match[1] : null
}

/** Extract all unique non-official npm package names for a single `packages.json` repository record. */
export function extractRepoNpmPackages(record) {
  if (!record || typeof record !== 'object') return []
  const list = Array.isArray(record.packages) ? record.packages : []
  const names = new Set()
  for (const pkg of list) {
    if (!pkg || typeof pkg !== 'object') continue
    const fromSource = typeof pkg.source === 'string' && pkg.source.startsWith('npm:')
      ? extractNpmPackageName(pkg.source)
      : null
    const fromInstall = fromSource ?? extractNpmPackageName(pkg.install)
    // Never attribute official @deepseek-ai/* host packages to community repositories.
    if (fromInstall !== null && !fromInstall.startsWith('@deepseek-ai/')) names.add(fromInstall)
  }
  return [...names]
}

/** Collect sorted unique npm package names across packages.json and optional subscription index. */
export function extractAllNpmPackages(packagesData, subscriptionIndex = null) {
  const names = new Set()
  for (const record of Object.values(packagesData?.entries ?? {})) {
    for (const name of extractRepoNpmPackages(record)) names.add(name)
  }
  for (const plugin of subscriptionIndex?.plugins ?? []) {
    if (typeof plugin?.name !== 'string') continue
    const hasNpm = Array.isArray(plugin.versions) && plugin.versions.some((v) => v?.source?.type === 'npm')
    if (!hasNpm) continue
    const normalized = extractNpmPackageName(plugin.name)
    if (normalized !== null) names.add(normalized)
  }
  return [...names].sort((a, b) => a.localeCompare(b, 'en'))
}

/**
 * Resolve weekly download totals for a repository from `npm-downloads.json`.
 * For monorepos with multiple npm packages, selects the highest-total package
 * (consistent with client hydration) so `total === npm + mirror` stays exact.
 */
export function resolveRepoNpmDownloads(packageNames, downloadsMap) {
  if (!downloadsMap || typeof downloadsMap !== 'object' || !Array.isArray(packageNames) || packageNames.length === 0) {
    return undefined
  }
  const table = downloadsMap.packages && typeof downloadsMap.packages === 'object' ? downloadsMap.packages : downloadsMap
  let best
  for (const name of packageNames) {
    const entry = table[name]
    if (!entry || typeof entry !== 'object') continue
    const npm = Number.isSafeInteger(entry.npm) && entry.npm >= 0 ? entry.npm : 0
    const mirror = Number.isSafeInteger(entry.mirror) && entry.mirror >= 0 ? entry.mirror : 0
    const total = npm + mirror
    if (total <= 0) continue
    if (
      best === undefined ||
      total > best.total ||
      (total === best.total && npm > best.npm)
    ) {
      best = { total, npm, mirror }
    }
  }
  return best
}

function isoDayUtc(date) {
  return date.toISOString().slice(0, 10)
}

function fallbackWindow(now) {
  const end = new Date(now.getTime() - DAY_MS)
  const start = new Date(now.getTime() - 7 * DAY_MS)
  return { start: isoDayUtc(start), end: isoDayUtc(end) }
}

function isFreshCarryForward(updatedAt, now, maxAgeDays) {
  if (typeof updatedAt !== 'string' || !ISO_DAY_PATTERN.test(updatedAt)) return false
  const ms = Date.parse(`${updatedAt}T00:00:00Z`)
  if (!Number.isFinite(ms)) return false
  return now.getTime() - ms <= maxAgeDays * DAY_MS
}

function retryAfterMs(response, attempt, baseMs) {
  const header = response?.headers?.get?.('retry-after')?.trim()
  if (header) {
    const seconds = Number(header)
    if (Number.isFinite(seconds) && seconds >= 0) return Math.min(30_000, Math.ceil(seconds * 1000))
    const dateMs = Date.parse(header) - Date.now()
    if (Number.isFinite(dateMs) && dateMs >= 0) return Math.min(30_000, dateMs)
  }
  return Math.min(30_000, Math.max(baseMs, 1_000) * attempt)
}

async function fetchJsonWithRetry(url, fetcher, { timeoutMs, maxRetries, retryBaseMs }) {
  for (let attempt = 0; attempt <= maxRetries; attempt += 1) {
    try {
      const response = await fetcher(url, {
        signal: AbortSignal.timeout(timeoutMs),
        headers: { accept: 'application/json' },
      })
      if (response.status === 404) {
        await response.body?.cancel?.()
        return { kind: 'not-found' }
      }
      if ((response.status === 429 || response.status >= 500) && attempt < maxRetries) {
        const waitMs = retryAfterMs(response, attempt + 1, retryBaseMs)
        await response.body?.cancel?.()
        if (waitMs > 0) await delay(waitMs)
        continue
      }
      if (!response.ok) {
        await response.body?.cancel?.()
        return { kind: 'error', reason: `HTTP ${response.status}` }
      }
      const data = await response.json()
      return { kind: 'ok', data }
    } catch (error) {
      if (attempt < maxRetries) {
        const waitMs = Math.min(15_000, Math.max(retryBaseMs, 500) * (attempt + 1))
        if (waitMs > 0) await delay(waitMs)
        continue
      }
      return { kind: 'error', reason: error?.message ?? String(error) }
    }
  }
  return { kind: 'error', reason: 'exhausted retries' }
}

async function runPool(items, concurrency, worker) {
  const limit = Math.max(1, Math.min(concurrency, items.length || 1))
  let cursor = 0
  const workers = Array.from({ length: limit }, async () => {
    while (cursor < items.length) {
      const index = cursor
      cursor += 1
      await worker(items[index], index)
    }
  })
  await Promise.all(workers)
}

/**
 * Fetch 7-day download counts from npmjs.org and registry.npmmirror.com for `packageNames`.
 * Aligns npmmirror to the exact `{start}:{end}` window returned by npmjs.org, and carries
 * forward fresh values from `previous` on transient network/429 failures.
 */
export async function collectNpmDownloads(
  packageNames,
  {
    fetcher = fetch,
    previous = null,
    subscriptionFallbackNpm = null,
    now = new Date(),
    npmConcurrency = 1,
    npmScopedDelayMs = 450,
    mirrorConcurrency = 8,
    npmBatchDelayMs = 200,
    timeoutMs = 15_000,
    maxRetries = 3,
    retryBaseMs = 2_000,
    carryForwardDays = DEFAULT_CARRY_FORWARD_DAYS,
  } = {},
) {
  const uniqueNames = [...new Set(packageNames)].sort((a, b) => a.localeCompare(b, 'en'))
  const npmResults = new Map() // name -> { ok: boolean, downloads: number }
  const mirrorResults = new Map() // name -> { ok: boolean, downloads: number }
  let detectedWindow = null

  const unscoped = uniqueNames.filter((name) => !name.startsWith('@'))
  const scoped = uniqueNames.filter((name) => name.startsWith('@'))

  // 1a. npmjs.org bulk requests (up to 128 unscoped names per request).
  const unscopedBatches = []
  for (let offset = 0; offset < unscoped.length; offset += 128) {
    unscopedBatches.push(unscoped.slice(offset, offset + 128))
  }
  for (let i = 0; i < unscopedBatches.length; i += 1) {
    if (i > 0 && npmBatchDelayMs > 0) await delay(npmBatchDelayMs)
    const batch = unscopedBatches[i]
    const encoded = batch.map((name) => encodeURIComponent(name)).join(',')
    const url = `https://api.npmjs.org/downloads/point/last-week/${encoded}`
    const result = await fetchJsonWithRetry(url, fetcher, { timeoutMs, maxRetries, retryBaseMs })
    if (result.kind === 'not-found') {
      for (const name of batch) npmResults.set(name, { ok: true, downloads: 0 })
      continue
    }
    if (result.kind !== 'ok') {
      for (const name of batch) npmResults.set(name, { ok: false, downloads: 0 })
      continue
    }
    const payload = result.data
    for (const name of batch) {
      const entry = batch.length === 1 ? payload : payload?.[name]
      if (entry === null || entry === undefined) {
        npmResults.set(name, { ok: true, downloads: 0 })
        continue
      }
      if (
        entry.package === name &&
        Number.isSafeInteger(entry.downloads) &&
        entry.downloads >= 0 &&
        ISO_DAY_PATTERN.test(entry.start ?? '') &&
        ISO_DAY_PATTERN.test(entry.end ?? '') &&
        entry.start <= entry.end
      ) {
        if (detectedWindow === null) detectedWindow = { start: entry.start, end: entry.end }
        npmResults.set(name, { ok: true, downloads: entry.downloads })
      } else {
        npmResults.set(name, { ok: false, downloads: 0 })
      }
    }
  }

  // 1b. npmjs.org single requests for scoped packages (paced to avoid 429 rate limits).
  await runPool(scoped, npmConcurrency, async (name, index) => {
    if (index > 0 && npmScopedDelayMs > 0) await delay(npmScopedDelayMs)
    const url = `https://api.npmjs.org/downloads/point/last-week/${encodeURIComponent(name)}`
    const result = await fetchJsonWithRetry(url, fetcher, { timeoutMs, maxRetries, retryBaseMs })
    if (result.kind === 'not-found') {
      npmResults.set(name, { ok: true, downloads: 0 })
      return
    }
    if (result.kind !== 'ok') {
      npmResults.set(name, { ok: false, downloads: 0 })
      return
    }
    const entry = result.data
    if (
      entry?.package === name &&
      Number.isSafeInteger(entry.downloads) &&
      entry.downloads >= 0 &&
      ISO_DAY_PATTERN.test(entry.start ?? '') &&
      ISO_DAY_PATTERN.test(entry.end ?? '') &&
      entry.start <= entry.end
    ) {
      if (detectedWindow === null) detectedWindow = { start: entry.start, end: entry.end }
      npmResults.set(name, { ok: true, downloads: entry.downloads })
    } else {
      npmResults.set(name, { ok: false, downloads: 0 })
    }
  })

  const window = detectedWindow ?? fallbackWindow(now)

  // 2. npmmirror.com single requests aligned to the exact same `{start}:{end}` window.
  await runPool(uniqueNames, mirrorConcurrency, async (name) => {
    const url = `https://registry.npmmirror.com/downloads/point/${window.start}:${window.end}/${encodeURIComponent(name)}`
    const result = await fetchJsonWithRetry(url, fetcher, { timeoutMs, maxRetries, retryBaseMs })
    if (result.kind === 'not-found') {
      mirrorResults.set(name, { ok: true, downloads: 0 })
      return
    }
    if (result.kind !== 'ok') {
      mirrorResults.set(name, { ok: false, downloads: 0 })
      return
    }
    const downloads = Number(result.data?.downloads)
    if (Number.isSafeInteger(downloads) && downloads >= 0) {
      mirrorResults.set(name, { ok: true, downloads })
    } else {
      mirrorResults.set(name, { ok: false, downloads: 0 })
    }
  })

  const today = isoDayUtc(now)
  const prevPackages = previous?.packages && typeof previous.packages === 'object' ? previous.packages : {}
  const packages = {}
  const stats = {
    totalPackages: uniqueNames.length,
    withDownloads: 0,
    npmOk: 0,
    npmFailed: 0,
    mirrorOk: 0,
    mirrorFailed: 0,
    carriedForward: 0,
  }

  for (const name of uniqueNames) {
    const npmRes = npmResults.get(name) ?? { ok: false, downloads: 0 }
    const mirrorRes = mirrorResults.get(name) ?? { ok: false, downloads: 0 }
    if (npmRes.ok) stats.npmOk += 1
    else stats.npmFailed += 1
    if (mirrorRes.ok) stats.mirrorOk += 1
    else stats.mirrorFailed += 1

    const prev = prevPackages[name]
    const canCarry = prev && isFreshCarryForward(prev.updated_at, now, carryForwardDays)
    const prevNpm = canCarry && Number.isSafeInteger(prev.npm) && prev.npm >= 0 ? prev.npm : 0
    const prevMirror = canCarry && Number.isSafeInteger(prev.mirror) && prev.mirror >= 0 ? prev.mirror : 0
    const subNpmRaw = subscriptionFallbackNpm?.get?.(name)
    const subNpm = Number.isSafeInteger(subNpmRaw) && subNpmRaw > 0 ? subNpmRaw : 0

    const npm = npmRes.ok ? npmRes.downloads : (prevNpm > 0 ? prevNpm : subNpm)
    const mirror = mirrorRes.ok ? mirrorRes.downloads : prevMirror
    const usedCarry = (!npmRes.ok && (prevNpm > 0 || subNpm > 0)) || (!mirrorRes.ok && prevMirror > 0)
    if (usedCarry) stats.carriedForward += 1

    if (npm + mirror > 0) {
      const updatedAt = npmRes.ok && mirrorRes.ok ? today : (canCarry ? prev.updated_at : today)
      packages[name] = { npm, mirror, updated_at: updatedAt }
      stats.withDownloads += 1
    }
  }

  return {
    data: {
      schema_version: 1,
      fetched_at: now.toISOString(),
      window,
      packages,
    },
    stats,
  }
}

async function main() {
  const root = new URL('../', import.meta.url)
  const packagesData = JSON.parse(await readFile(new URL('data/packages.json', root), 'utf8'))
  let subscriptionIndex = null
  try {
    subscriptionIndex = JSON.parse(await readFile(new URL('data/dsh-market-index.json', root), 'utf8'))
  } catch (error) {
    if (error?.code !== 'ENOENT') throw error
  }
  let previous = null
  try {
    previous = JSON.parse(await readFile(new URL('data/npm-downloads.json', root), 'utf8'))
  } catch (error) {
    if (error?.code !== 'ENOENT') throw error
  }

  const subscriptionFallbackNpm = new Map()
  for (const plugin of subscriptionIndex?.plugins ?? []) {
    const dl = plugin?.metadata?.sortKeys?.npm_weekly_downloads
    if (typeof plugin?.name === 'string' && Number.isSafeInteger(dl) && dl > 0) {
      subscriptionFallbackNpm.set(plugin.name, dl)
    }
  }

  const allNames = extractAllNpmPackages(packagesData, subscriptionIndex)
  console.log(`Collecting weekly npm + npmmirror downloads for ${allNames.length} packages...`)
  const { data, stats } = await collectNpmDownloads(allNames, { previous, subscriptionFallbackNpm })
  await writeFile(new URL('data/npm-downloads.json', root), `${JSON.stringify(data, null, 2)}\n`, 'utf8')
  console.log(
    `Wrote data/npm-downloads.json — window ${data.window.start}..${data.window.end}, ` +
    `${stats.withDownloads}/${stats.totalPackages} with downloads ` +
    `(npm ok=${stats.npmOk} fail=${stats.npmFailed}, mirror ok=${stats.mirrorOk} fail=${stats.mirrorFailed}, carried=${stats.carriedForward}).`,
  )
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  await main()
}
