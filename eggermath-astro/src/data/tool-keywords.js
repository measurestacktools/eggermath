// Merged competitor-researched keywords for every tool and category.
// Group files are added here as they are produced.
import { keywordsPdf, categoryKeywordsPdf } from './keywords-pdf.js'
import { keywordsMedia, categoryKeywordsImage, categoryKeywordsText } from './keywords-media.js'

const TOOL_KEYWORDS = {
  ...keywordsPdf,
  ...keywordsMedia,
}

export const CATEGORY_KEYWORDS = {
  pdf: categoryKeywordsPdf,
  image: categoryKeywordsImage,
  text: categoryKeywordsText,
}

export const toolKeywords = (slug) => TOOL_KEYWORDS[slug] || []

export const categoryKeywords = (id) => CATEGORY_KEYWORDS[id] || []
