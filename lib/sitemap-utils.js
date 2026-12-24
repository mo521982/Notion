const isAbsoluteHttpUrl = value =>
  typeof value === 'string' && /^(https?:)?\/\//i.test(value.trim())

// 文件类路径（feed.xml、图片等）不加结尾斜杠；页面路径统一带结尾斜杠，
// 与站点 trailingSlash 的跳转目标一致，避免 sitemap/canonical 被判为重定向。
const FILE_EXTENSION_PATTERN =
  /\.(xml|json|txt|html?|pdf|jpe?g|png|gif|webp|svg|ico|css|js|mp3|mp4|zip)$/i

const encodePathSegment = segment => {
  let decoded = segment
  try {
    decoded = decodeURIComponent(segment)
  } catch (error) {
    // 本身含非法 % 序列时按原文编码
  }
  return encodeURIComponent(decoded)
}

const encodePath = path =>
  path
    .split('/')
    .filter(Boolean)
    .map(encodePathSegment)
    .join('/')

const withTrailingSlash = path => {
  if (!path) return '/'
  if (path.endsWith('/')) return path
  const lastSegment = path.split('/').filter(Boolean).pop() || ''
  if (FILE_EXTENSION_PATTERN.test(lastSegment)) return path
  return `${path}/`
}

export const normalizeSitemapBaseUrl = link => {
  if (typeof link !== 'string') return ''
  return link.trim().replace(/\/+$/, '')
}

export const normalizeSitemapLocale = locale => {
  if (!locale) return ''
  const value = String(locale).trim()
  if (!value) return ''
  return value.startsWith('/') ? value : `/${value}`
}

export const toSitemapDateString = (
  dateInput,
  fallbackDate = new Date().toISOString().split('T')[0]
) => {
  const date = new Date(dateInput)
  if (Number.isNaN(date.getTime())) {
    return fallbackDate
  }
  return date.toISOString().split('T')[0]
}

export const buildSitemapLoc = ({
  baseUrl,
  locale = '',
  slug
} = {}) => {
  const normalizedBaseUrl = normalizeSitemapBaseUrl(baseUrl)
  if (!normalizedBaseUrl) return null

  const normalizedLocale = normalizeSitemapLocale(locale)

  if (slug === undefined || slug === null || slug === '') {
    return `${normalizedBaseUrl}${withTrailingSlash(normalizedLocale)}`
  }

  const rawSlug = String(slug).trim()
  if (!rawSlug || rawSlug.startsWith('#')) {
    return null
  }

  if (isAbsoluteHttpUrl(rawSlug)) {
    try {
      const targetUrl = new URL(rawSlug, normalizedBaseUrl)
      const siteUrl = new URL(normalizedBaseUrl)

      // sitemap 仅收录本站链接，避免外链混入
      if (targetUrl.hostname !== siteUrl.hostname) {
        return null
      }

      targetUrl.pathname = withTrailingSlash(
        encodePath(targetUrl.pathname)
          ? `/${encodePath(targetUrl.pathname)}`
          : ''
      )
      return targetUrl.toString()
    } catch (error) {
      return null
    }
  }

  const normalizedSlug = encodePath(rawSlug.replace(/^\/+/, ''))
  if (!normalizedSlug) {
    return `${normalizedBaseUrl}${withTrailingSlash(normalizedLocale)}`
  }

  return `${normalizedBaseUrl}${withTrailingSlash(
    `${normalizedLocale}/${normalizedSlug}`
  )}`
}

export const normalizeSiteUrl = normalizeSitemapBaseUrl

export const createSiteUrl = (baseUrl, slug) =>
  buildSitemapLoc({ baseUrl, slug })
