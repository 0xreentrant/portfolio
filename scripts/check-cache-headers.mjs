// Fails when the live site loses the cache headers from deploy/gitresethard.nginx.conf.
// Usage: node scripts/check-cache-headers.mjs [origin ...]

const origins = process.argv.length > 2
  ? process.argv.slice(2)
  : ['https://gitresethard.com', 'https://www.gitresethard.com']

// The last path has no file, so it tests the index.html fallback.
const pages = ['/', '/work-history/', '/articles.html', '/cache-header-check']
const THIRTY_DAYS = 30 * 24 * 60 * 60
const failures = []

function fail(url, problem) {
  failures.push(`${url}: ${problem}`)
}

async function get(url) {
  for (let attempt = 1; ; attempt++) {
    try {
      const response = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(15_000) })
      const body = await response.text()
      if (response.status === 200) return { headers: response.headers, body }
      if (response.status < 500 || attempt === 3) {
        fail(url, `expected 200, got ${response.status}`)
        return null
      }
    } catch (error) {
      if (attempt === 3) {
        fail(url, `request failed (${error.cause?.message ?? error.message})`)
        return null
      }
    }
    await new Promise((resolve) => setTimeout(resolve, 3000))
  }
}

function directives(headers) {
  return (headers.get('cache-control') ?? '').toLowerCase().split(',').map((part) => part.trim())
}

for (const origin of origins) {
  const assets = new Set(['/og-image.png'])

  for (const page of pages) {
    const url = origin + page
    const result = await get(url)
    if (!result) continue

    const cache = directives(result.headers)
    if (!cache.includes('no-cache')) {
      fail(url, `HTML needs Cache-Control: no-cache, got "${cache.join(', ')}"`)
    }

    const hashed = result.body.match(/\/assets\/[^"'\s]+\.(?:js|css)/g) ?? []
    if (hashed.length === 0) fail(url, 'found no built assets in the HTML')
    for (const asset of hashed) assets.add(asset)
  }

  for (const asset of assets) {
    const url = origin + asset
    const result = await get(url)
    if (!result) continue

    const cache = directives(result.headers)
    const maxAge = Number(cache.find((part) => part.startsWith('max-age='))?.slice(8) ?? 0)
    const uncached = cache.includes('no-cache') || cache.includes('no-store')
    if (uncached || !cache.includes('immutable') || !(maxAge >= THIRTY_DAYS)) {
      fail(url, `asset needs max-age of 30 days and immutable, got "${cache.join(', ')}"`)
    }
  }
}

if (failures.length > 0) {
  const prefix = process.env.GITHUB_ACTIONS ? '::error title=Cache headers::' : 'FAIL '
  for (const failure of failures) console.error(prefix + failure)
  console.error('The files may be deployed, but nginx is not caching them as intended. See "nginx and caching" in README.md.')
  process.exitCode = 1
} else {
  console.log(`Cache headers OK on ${origins.join(', ')}`)
}
