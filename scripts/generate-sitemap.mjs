#!/usr/bin/env node
// Generate sitemap.xml from tools data
// Run: node scripts/generate-sitemap.mjs

const BASE = 'https://seocent.com'
const today = new Date().toISOString().split('T')[0]

const staticPages = ['/', '/categories', '/blog', '/about', '/contact']

const toolSlugs = [
  'word-counter','character-counter','lorem-ipsum-generator','text-case-converter',
  'plagiarism-checker-guide','grammar-checker-tips','article-rewriter-tips',
  'readability-checker','keyword-density-checker','text-to-slug',
  'meta-tag-generator','serp-preview','open-graph-generator','twitter-card-generator',
  'schema-markup-generator','robots-txt-generator','xml-sitemap-generator',
  'canonical-tag-generator','hreflang-tag-generator','redirect-checker',
  'json-formatter','html-minifier','css-minifier','js-minifier',
  'html-entity-encoder','url-encoder','base64-encoder','md5-generator',
  'sha256-generator','color-converter',
  'image-to-base64','svg-to-base64','favicon-generator-guide','image-size-calculator',
  'aspect-ratio-calculator','css-gradient-generator','box-shadow-generator',
  'border-radius-generator','flexbox-generator','grid-generator',
  'password-generator','uuid-generator','qr-code-generator','timestamp-converter',
  'cron-expression-builder','regex-tester','diff-checker','markdown-to-html',
  'csv-to-json','json-to-csv',
]

const urls = [
  ...staticPages.map(p => ({ loc: `${BASE}${p}`, priority: p === '/' ? '1.0' : '0.7' })),
  ...toolSlugs.map(s => ({ loc: `${BASE}/tools/${s}`, priority: '0.8' })),
]

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${today}</lastmod>
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>`

import { writeFileSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const outPath = join(__dirname, '..', 'public', 'sitemap.xml')
writeFileSync(outPath, xml)
console.log(`✅ Sitemap written to ${outPath} (${urls.length} URLs)`)
