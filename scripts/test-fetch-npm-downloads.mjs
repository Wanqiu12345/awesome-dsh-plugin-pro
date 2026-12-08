import test from 'node:test'
import assert from 'node:assert/strict'
import {
  collectNpmDownloads,
  extractAllNpmPackages,
  extractNpmPackageName,
  extractRepoNpmPackages,
  resolveRepoNpmDownloads,
} from './fetch-npm-downloads.mjs'

test('extractNpmPackageName normalizes npm specs and ignores git/url targets', () => {
  assert.equal(extractNpmPackageName('npm:dsh-market-pro'), 'dsh-market-pro')
  assert.equal(extractNpmPackageName('npm:@scope/pkg@1.2.3'), '@scope/pkg')
  assert.equal(extractNpmPackageName('@scope/pkg@latest'), '@scope/pkg')
  assert.equal(extractNpmPackageName('dsh-mole@0.5.0'), 'dsh-mole')
  assert.equal(extractNpmPackageName('https://github.com/a/b'), null)
  assert.equal(extractNpmPackageName('github:a/b'), null)
  assert.equal(extractNpmPackageName(''), null)
})

test('extractAllNpmPackages deduplicates packages.json and subscription npm entries', () => {
  const packagesData = {
    entries: {
      'a/b': {
        packages: [
          { source: 'npm:pkg-a', install: 'pkg-a' },
          { source: 'npm:@org/pkg-b', install: '@org/pkg-b@1.0.0' },
          { source: 'npm:@deepseek-ai/dsh-web-app', install: '@deepseek-ai/dsh-web-app' },
          { source: 'github:a/b', install: 'https://github.com/a/b' },
        ],
      },
    },
  }
  const subscription = {
    plugins: [
      { name: 'pkg-a', versions: [{ source: { type: 'npm' } }] },
      { name: 'pkg-sub-only', versions: [{ source: { type: 'npm' } }] },
      { name: 'git-only', versions: [{ source: { type: 'git' } }] },
    ],
  }
  assert.deepEqual(extractRepoNpmPackages(packagesData.entries['a/b']), ['pkg-a', '@org/pkg-b'])
  assert.deepEqual(extractAllNpmPackages(packagesData, subscription), ['@org/pkg-b', 'pkg-a', 'pkg-sub-only'])
})

test('collectNpmDownloads aligns npmmirror window, handles scoped/404, and carries forward transient failures', async () => {
  const seenUrls = []
  const fetcher = async (url) => {
    seenUrls.push(url)
    if (url.startsWith('https://api.npmjs.org/downloads/point/last-week/pkg-a,pkg-zero')) {
      return new Response(JSON.stringify({
        'pkg-a': { package: 'pkg-a', downloads: 3000, start: '2026-11-30', end: '2026-12-06' },
        'pkg-zero': null,
      }), { status: 200 })
    }
    if (url === 'https://api.npmjs.org/downloads/point/last-week/%40org%2Fscoped') {
      return new Response(JSON.stringify({
        package: '@org/scoped', downloads: 500, start: '2026-11-30', end: '2026-12-06',
      }), { status: 200 })
    }
    if (url === 'https://api.npmjs.org/downloads/point/last-week/%40org%2Fflaky') {
      return new Response('rate limited', { status: 429 })
    }
    if (url === 'https://registry.npmmirror.com/downloads/point/2026-11-30:2026-12-06/pkg-a') {
      return new Response(JSON.stringify({ downloads: 1200 }), { status: 200 })
    }
    if (url === 'https://registry.npmmirror.com/downloads/point/2026-11-30:2026-12-06/pkg-zero') {
      return new Response(JSON.stringify({ error: '[NOT_FOUND]' }), { status: 404 })
    }
    if (url === 'https://registry.npmmirror.com/downloads/point/2026-11-30:2026-12-06/%40org%2Fscoped') {
      return new Response(JSON.stringify({ downloads: 250 }), { status: 200 })
    }
    if (url === 'https://registry.npmmirror.com/downloads/point/2026-11-30:2026-12-06/%40org%2Fflaky') {
      return new Response('server error', { status: 503 })
    }
    throw new Error(`Unexpected URL: ${url}`)
  }

  const now = new Date('2026-12-08T00:00:00Z')
  const previous = {
    packages: {
      '@org/flaky': { npm: 400, mirror: 100, updated_at: '2026-12-06' },
    },
  }
  const { data, stats } = await collectNpmDownloads(
    ['pkg-a', 'pkg-zero', '@org/scoped', '@org/flaky'],
    { fetcher, previous, now, npmBatchDelayMs: 0, npmScopedDelayMs: 0, maxRetries: 0, retryBaseMs: 0 },
  )

  assert.deepEqual(data.window, { start: '2026-11-30', end: '2026-12-06' })
  assert.deepEqual(data.packages, {
    '@org/flaky': { npm: 400, mirror: 100, updated_at: '2026-12-06' },
    '@org/scoped': { npm: 500, mirror: 250, updated_at: '2026-12-08' },
    'pkg-a': { npm: 3000, mirror: 1200, updated_at: '2026-12-08' },
  })
  assert.equal(stats.withDownloads, 3)
  assert.equal(stats.carriedForward, 1)
  assert.ok(seenUrls.some((u) => u.includes('2026-11-30:2026-12-06/pkg-a')))
})

test('resolveRepoNpmDownloads picks the highest-total package for monorepos', () => {
  const map = {
    packages: {
      'pkg-small': { npm: 100, mirror: 50 },
      'pkg-big': { npm: 800, mirror: 400 },
    },
  }
  assert.deepEqual(resolveRepoNpmDownloads(['pkg-small', 'pkg-big'], map), {
    total: 1200,
    npm: 800,
    mirror: 400,
  })
  assert.equal(resolveRepoNpmDownloads(['missing'], map), undefined)
})
