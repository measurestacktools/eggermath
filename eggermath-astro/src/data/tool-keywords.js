// Merged competitor-researched keywords for every tool and category.
// Group files are added here as they are produced.
import { keywordsPdf, categoryKeywordsPdf } from './keywords-pdf.js'
import { keywordsMedia, categoryKeywordsImage, categoryKeywordsText } from './keywords-media.js'
import { keywordsDev, categoryKeywords as categoryKeywordsDev } from './keywords-dev.js'

const TOOL_KEYWORDS = {
  ...keywordsPdf,
  ...keywordsMedia,
  ...keywordsDev,
}

export const CATEGORY_KEYWORDS = {
  pdf: categoryKeywordsPdf,
  image: categoryKeywordsImage,
  text: categoryKeywordsText,
  dev: categoryKeywordsDev.dev,
  calc: categoryKeywordsDev.calc,
  gen: categoryKeywordsDev.gen,
  color: categoryKeywordsDev.color,
  web: categoryKeywordsDev.web,
}

export const toolKeywords = (slug) => TOOL_KEYWORDS[slug] || []

export const categoryKeywords = (id) => CATEGORY_KEYWORDS[id] || []
