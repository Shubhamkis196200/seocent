import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import CategoriesPage from './pages/CategoriesPage'
import BlogPage from './pages/BlogPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import NotFoundPage from './pages/NotFoundPage'

// Text tools
import WordCounter from './tools/text/WordCounter'
import CharacterCounter from './tools/text/CharacterCounter'
import LoremIpsumGenerator from './tools/text/LoremIpsumGenerator'
import TextCaseConverter from './tools/text/TextCaseConverter'
import PlagiarismCheckerGuide from './tools/text/PlagiarismCheckerGuide'
import GrammarCheckerTips from './tools/text/GrammarCheckerTips'
import ArticleRewriterTips from './tools/text/ArticleRewriterTips'
import ReadabilityChecker from './tools/text/ReadabilityChecker'
import KeywordDensityChecker from './tools/text/KeywordDensityChecker'
import TextToSlug from './tools/text/TextToSlug'

// SEO tools
import MetaTagGenerator from './tools/seo/MetaTagGenerator'
import SerpPreview from './tools/seo/SerpPreview'
import OpenGraphGenerator from './tools/seo/OpenGraphGenerator'
import TwitterCardGenerator from './tools/seo/TwitterCardGenerator'
import SchemaMarkupGenerator from './tools/seo/SchemaMarkupGenerator'
import RobotsTxtGenerator from './tools/seo/RobotsTxtGenerator'
import XmlSitemapGenerator from './tools/seo/XmlSitemapGenerator'
import CanonicalTagGenerator from './tools/seo/CanonicalTagGenerator'
import HreflangTagGenerator from './tools/seo/HreflangTagGenerator'
import RedirectChecker from './tools/seo/RedirectChecker'

// Dev tools
import JsonFormatter from './tools/dev/JsonFormatter'
import HtmlMinifier from './tools/dev/HtmlMinifier'
import CssMinifier from './tools/dev/CssMinifier'
import JsMinifier from './tools/dev/JsMinifier'
import HtmlEntityEncoder from './tools/dev/HtmlEntityEncoder'
import UrlEncoder from './tools/dev/UrlEncoder'
import Base64Encoder from './tools/dev/Base64Encoder'
import Md5Generator from './tools/dev/Md5Generator'
import Sha256Generator from './tools/dev/Sha256Generator'
import ColorConverter from './tools/dev/ColorConverter'

// Image tools
import ImageToBase64 from './tools/image/ImageToBase64'
import SvgToBase64 from './tools/image/SvgToBase64'
import FaviconGeneratorGuide from './tools/image/FaviconGeneratorGuide'
import ImageSizeCalculator from './tools/image/ImageSizeCalculator'
import AspectRatioCalculator from './tools/image/AspectRatioCalculator'
import CssGradientGenerator from './tools/image/CssGradientGenerator'
import BoxShadowGenerator from './tools/image/BoxShadowGenerator'
import BorderRadiusGenerator from './tools/image/BorderRadiusGenerator'
import FlexboxGenerator from './tools/image/FlexboxGenerator'
import GridGenerator from './tools/image/GridGenerator'

// Utility tools
import PasswordGenerator from './tools/utility/PasswordGenerator'
import UuidGenerator from './tools/utility/UuidGenerator'
import QrCodeGenerator from './tools/utility/QrCodeGenerator'
import TimestampConverter from './tools/utility/TimestampConverter'
import CronExpressionBuilder from './tools/utility/CronExpressionBuilder'
import RegexTester from './tools/utility/RegexTester'
import DiffChecker from './tools/utility/DiffChecker'
import MarkdownToHtml from './tools/utility/MarkdownToHtml'
import CsvToJson from './tools/utility/CsvToJson'
import JsonToCsv from './tools/utility/JsonToCsv'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          {/* Text */}
          <Route path="/tools/word-counter" element={<WordCounter />} />
          <Route path="/tools/character-counter" element={<CharacterCounter />} />
          <Route path="/tools/lorem-ipsum-generator" element={<LoremIpsumGenerator />} />
          <Route path="/tools/text-case-converter" element={<TextCaseConverter />} />
          <Route path="/tools/plagiarism-checker-guide" element={<PlagiarismCheckerGuide />} />
          <Route path="/tools/grammar-checker-tips" element={<GrammarCheckerTips />} />
          <Route path="/tools/article-rewriter-tips" element={<ArticleRewriterTips />} />
          <Route path="/tools/readability-checker" element={<ReadabilityChecker />} />
          <Route path="/tools/keyword-density-checker" element={<KeywordDensityChecker />} />
          <Route path="/tools/text-to-slug" element={<TextToSlug />} />
          {/* SEO */}
          <Route path="/tools/meta-tag-generator" element={<MetaTagGenerator />} />
          <Route path="/tools/serp-preview" element={<SerpPreview />} />
          <Route path="/tools/open-graph-generator" element={<OpenGraphGenerator />} />
          <Route path="/tools/twitter-card-generator" element={<TwitterCardGenerator />} />
          <Route path="/tools/schema-markup-generator" element={<SchemaMarkupGenerator />} />
          <Route path="/tools/robots-txt-generator" element={<RobotsTxtGenerator />} />
          <Route path="/tools/xml-sitemap-generator" element={<XmlSitemapGenerator />} />
          <Route path="/tools/canonical-tag-generator" element={<CanonicalTagGenerator />} />
          <Route path="/tools/hreflang-tag-generator" element={<HreflangTagGenerator />} />
          <Route path="/tools/redirect-checker" element={<RedirectChecker />} />
          {/* Dev */}
          <Route path="/tools/json-formatter" element={<JsonFormatter />} />
          <Route path="/tools/html-minifier" element={<HtmlMinifier />} />
          <Route path="/tools/css-minifier" element={<CssMinifier />} />
          <Route path="/tools/js-minifier" element={<JsMinifier />} />
          <Route path="/tools/html-entity-encoder" element={<HtmlEntityEncoder />} />
          <Route path="/tools/url-encoder" element={<UrlEncoder />} />
          <Route path="/tools/base64-encoder" element={<Base64Encoder />} />
          <Route path="/tools/md5-generator" element={<Md5Generator />} />
          <Route path="/tools/sha256-generator" element={<Sha256Generator />} />
          <Route path="/tools/color-converter" element={<ColorConverter />} />
          {/* Image */}
          <Route path="/tools/image-to-base64" element={<ImageToBase64 />} />
          <Route path="/tools/svg-to-base64" element={<SvgToBase64 />} />
          <Route path="/tools/favicon-generator-guide" element={<FaviconGeneratorGuide />} />
          <Route path="/tools/image-size-calculator" element={<ImageSizeCalculator />} />
          <Route path="/tools/aspect-ratio-calculator" element={<AspectRatioCalculator />} />
          <Route path="/tools/css-gradient-generator" element={<CssGradientGenerator />} />
          <Route path="/tools/box-shadow-generator" element={<BoxShadowGenerator />} />
          <Route path="/tools/border-radius-generator" element={<BorderRadiusGenerator />} />
          <Route path="/tools/flexbox-generator" element={<FlexboxGenerator />} />
          <Route path="/tools/grid-generator" element={<GridGenerator />} />
          {/* Utility */}
          <Route path="/tools/password-generator" element={<PasswordGenerator />} />
          <Route path="/tools/uuid-generator" element={<UuidGenerator />} />
          <Route path="/tools/qr-code-generator" element={<QrCodeGenerator />} />
          <Route path="/tools/timestamp-converter" element={<TimestampConverter />} />
          <Route path="/tools/cron-expression-builder" element={<CronExpressionBuilder />} />
          <Route path="/tools/regex-tester" element={<RegexTester />} />
          <Route path="/tools/diff-checker" element={<DiffChecker />} />
          <Route path="/tools/markdown-to-html" element={<MarkdownToHtml />} />
          <Route path="/tools/csv-to-json" element={<CsvToJson />} />
          <Route path="/tools/json-to-csv" element={<JsonToCsv />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
