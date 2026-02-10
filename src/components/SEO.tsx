import { Helmet } from 'react-helmet-async'

interface SEOProps {
  title: string
  description: string
  path?: string
  jsonLd?: object
}

const SITE = 'SeoCent'
const BASE = 'https://seocent.com'

export default function SEO({ title, description, path, jsonLd }: SEOProps) {
  const fullTitle = title === SITE ? `${SITE} — 50+ Free SEO Tools Online` : `${title} | ${SITE}`
  const url = path ? `${BASE}${path}` : BASE

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE,
    url: BASE,
    description: '50+ free online SEO tools for content creators, developers, and marketers.',
    potentialAction: {
      '@type': 'SearchAction',
      target: `${BASE}/?q={search_term_string}`,
      'query-input': 'required name=search_term_string'
    }
  }

  const pageSchema = jsonLd || {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: fullTitle,
    description,
    url,
    isPartOf: { '@type': 'WebSite', name: SITE, url: BASE },
    publisher: {
      '@type': 'Organization',
      name: SITE,
      url: BASE
    }
  }

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE} />
      <meta property="og:image" content={`${BASE}/og-image.png`} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={`${BASE}/og-image.png`} />
      <meta name="robots" content="index, follow" />
      <script type="application/ld+json">{JSON.stringify(websiteSchema)}</script>
      <script type="application/ld+json">{JSON.stringify(pageSchema)}</script>
    </Helmet>
  )
}
