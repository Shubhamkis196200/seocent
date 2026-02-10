

export interface Tool {
  slug: string
  name: string
  description: string
  category: string
  categorySlug: string
}

export const categories = [
  { name: 'Text & Content', slug: 'text-content', icon: 'FileText', color: '#2563EB' },
  { name: 'SEO Analysis', slug: 'seo-analysis', icon: 'Type', color: '#059669' },
  { name: 'Developer Tools', slug: 'developer', icon: 'Code', color: '#7C3AED' },
  { name: 'Image & Media', slug: 'image-media', icon: 'Image', color: '#DC2626' },
  { name: 'Utility & Misc', slug: 'utility', icon: 'Wrench', color: '#D97706' },
]

export const tools: Tool[] = [
  // Text & Content
  { slug: 'word-counter', name: 'Word Counter', description: 'Count words, characters, sentences, paragraphs, reading & speaking time', category: 'Text & Content', categorySlug: 'text-content' },
  { slug: 'character-counter', name: 'Character Counter', description: 'Count characters with/without spaces, special characters', category: 'Text & Content', categorySlug: 'text-content' },
  { slug: 'lorem-ipsum-generator', name: 'Lorem Ipsum Generator', description: 'Generate placeholder text by paragraphs, words, or sentences', category: 'Text & Content', categorySlug: 'text-content' },
  { slug: 'text-case-converter', name: 'Text Case Converter', description: 'Convert to UPPER, lower, Title, camelCase, snake_case, kebab-case', category: 'Text & Content', categorySlug: 'text-content' },
  { slug: 'plagiarism-checker-guide', name: 'Plagiarism Checker Guide', description: 'Learn how to check plagiarism with free tools & alternatives', category: 'Text & Content', categorySlug: 'text-content' },
  { slug: 'grammar-checker-tips', name: 'Grammar Checker Tips', description: 'Writing improvement suggestions & grammar checking guide', category: 'Text & Content', categorySlug: 'text-content' },
  { slug: 'article-rewriter-tips', name: 'Article Rewriter Tips', description: 'Paraphrasing techniques & rewriting guide', category: 'Text & Content', categorySlug: 'text-content' },
  { slug: 'readability-checker', name: 'Readability Checker', description: 'Flesch-Kincaid, Gunning Fog, Coleman-Liau & ARI scores', category: 'Text & Content', categorySlug: 'text-content' },
  { slug: 'keyword-density-checker', name: 'Keyword Density Checker', description: 'Analyze 1-word, 2-word, 3-word phrase density in text', category: 'Text & Content', categorySlug: 'text-content' },
  { slug: 'text-to-slug', name: 'Text to Slug Converter', description: 'Convert any text to a URL-friendly slug', category: 'Text & Content', categorySlug: 'text-content' },
  // SEO Analysis
  { slug: 'meta-tag-generator', name: 'Meta Tag Generator', description: 'Generate complete HTML meta tags with copy button', category: 'SEO Analysis', categorySlug: 'seo-analysis' },
  { slug: 'serp-preview', name: 'SERP Preview Tool', description: 'See how your page appears in Google search results', category: 'SEO Analysis', categorySlug: 'seo-analysis' },
  { slug: 'open-graph-generator', name: 'Open Graph Generator', description: 'Create OG tags for social media sharing', category: 'SEO Analysis', categorySlug: 'seo-analysis' },
  { slug: 'twitter-card-generator', name: 'Twitter Card Generator', description: 'Generate Twitter Card meta tags', category: 'SEO Analysis', categorySlug: 'seo-analysis' },
  { slug: 'schema-markup-generator', name: 'Schema Markup Generator', description: 'Generate JSON-LD for Article, FAQ, HowTo, Product & more', category: 'SEO Analysis', categorySlug: 'seo-analysis' },
  { slug: 'robots-txt-generator', name: 'Robots.txt Generator', description: 'Visual builder for robots.txt with allow/disallow rules', category: 'SEO Analysis', categorySlug: 'seo-analysis' },
  { slug: 'xml-sitemap-generator', name: 'XML Sitemap Generator', description: 'Input URLs and generate a valid XML sitemap', category: 'SEO Analysis', categorySlug: 'seo-analysis' },
  { slug: 'canonical-tag-generator', name: 'Canonical Tag Generator', description: 'Generate proper canonical link tags', category: 'SEO Analysis', categorySlug: 'seo-analysis' },
  { slug: 'hreflang-tag-generator', name: 'Hreflang Tag Generator', description: 'Generate hreflang tags for multilingual sites', category: 'SEO Analysis', categorySlug: 'seo-analysis' },
  { slug: 'redirect-checker', name: 'Redirect Checker', description: 'Check URL redirect chains (client-side simulation)', category: 'SEO Analysis', categorySlug: 'seo-analysis' },
  // Developer Tools
  { slug: 'json-formatter', name: 'JSON Formatter/Validator', description: 'Prettify and validate JSON data', category: 'Developer Tools', categorySlug: 'developer' },
  { slug: 'html-minifier', name: 'HTML Minifier', description: 'Minify HTML code to reduce file size', category: 'Developer Tools', categorySlug: 'developer' },
  { slug: 'css-minifier', name: 'CSS Minifier', description: 'Minify CSS code for production', category: 'Developer Tools', categorySlug: 'developer' },
  { slug: 'js-minifier', name: 'JavaScript Minifier', description: 'Basic JavaScript minification', category: 'Developer Tools', categorySlug: 'developer' },
  { slug: 'html-entity-encoder', name: 'HTML Entity Encoder/Decoder', description: 'Encode and decode HTML entities', category: 'Developer Tools', categorySlug: 'developer' },
  { slug: 'url-encoder', name: 'URL Encoder/Decoder', description: 'Encode and decode URL strings', category: 'Developer Tools', categorySlug: 'developer' },
  { slug: 'base64-encoder', name: 'Base64 Encoder/Decoder', description: 'Convert text to and from Base64', category: 'Developer Tools', categorySlug: 'developer' },
  { slug: 'md5-generator', name: 'MD5 Generator', description: 'Generate MD5 hash from text input', category: 'Developer Tools', categorySlug: 'developer' },
  { slug: 'sha256-generator', name: 'SHA256 Generator', description: 'Generate SHA-256 hash from text', category: 'Developer Tools', categorySlug: 'developer' },
  { slug: 'color-converter', name: 'Color Converter', description: 'Convert between HEX, RGB, and HSL with color picker', category: 'Developer Tools', categorySlug: 'developer' },
  // Image & Media
  { slug: 'image-to-base64', name: 'Image to Base64', description: 'Upload an image and get Base64 string', category: 'Image & Media', categorySlug: 'image-media' },
  { slug: 'svg-to-base64', name: 'SVG to Base64', description: 'Paste SVG code and get Base64 data URI', category: 'Image & Media', categorySlug: 'image-media' },
  { slug: 'favicon-generator-guide', name: 'Favicon Generator Guide', description: 'How to create favicons with required sizes', category: 'Image & Media', categorySlug: 'image-media' },
  { slug: 'image-size-calculator', name: 'Image Size Calculator', description: 'Calculate print size from dimensions & DPI', category: 'Image & Media', categorySlug: 'image-media' },
  { slug: 'aspect-ratio-calculator', name: 'Aspect Ratio Calculator', description: 'Calculate aspect ratio and resize dimensions', category: 'Image & Media', categorySlug: 'image-media' },
  { slug: 'css-gradient-generator', name: 'CSS Gradient Generator', description: 'Visual gradient builder with CSS code output', category: 'Image & Media', categorySlug: 'image-media' },
  { slug: 'box-shadow-generator', name: 'Box Shadow Generator', description: 'Visual shadow builder with CSS output', category: 'Image & Media', categorySlug: 'image-media' },
  { slug: 'border-radius-generator', name: 'Border Radius Generator', description: 'Visual border radius builder with CSS', category: 'Image & Media', categorySlug: 'image-media' },
  { slug: 'flexbox-generator', name: 'CSS Flexbox Generator', description: 'Visual flexbox layout builder', category: 'Image & Media', categorySlug: 'image-media' },
  { slug: 'grid-generator', name: 'CSS Grid Generator', description: 'Visual CSS grid builder with code', category: 'Image & Media', categorySlug: 'image-media' },
  // Utility
  { slug: 'password-generator', name: 'Password Generator', description: 'Generate secure passwords with custom options', category: 'Utility & Misc', categorySlug: 'utility' },
  { slug: 'uuid-generator', name: 'UUID Generator', description: 'Generate UUID v4 identifiers', category: 'Utility & Misc', categorySlug: 'utility' },
  { slug: 'qr-code-generator', name: 'QR Code Generator', description: 'Generate QR codes from text or URLs', category: 'Utility & Misc', categorySlug: 'utility' },
  { slug: 'timestamp-converter', name: 'Timestamp Converter', description: 'Convert between Unix timestamps and human dates', category: 'Utility & Misc', categorySlug: 'utility' },
  { slug: 'cron-expression-builder', name: 'Cron Expression Builder', description: 'Visual cron schedule builder', category: 'Utility & Misc', categorySlug: 'utility' },
  { slug: 'regex-tester', name: 'Regex Tester', description: 'Test regex patterns with match highlighting', category: 'Utility & Misc', categorySlug: 'utility' },
  { slug: 'diff-checker', name: 'Diff Checker', description: 'Compare two texts and see differences', category: 'Utility & Misc', categorySlug: 'utility' },
  { slug: 'markdown-to-html', name: 'Markdown to HTML', description: 'Convert Markdown to HTML output', category: 'Utility & Misc', categorySlug: 'utility' },
  { slug: 'csv-to-json', name: 'CSV to JSON Converter', description: 'Convert CSV data to JSON format', category: 'Utility & Misc', categorySlug: 'utility' },
  { slug: 'json-to-csv', name: 'JSON to CSV Converter', description: 'Convert JSON data to CSV format', category: 'Utility & Misc', categorySlug: 'utility' },
]
