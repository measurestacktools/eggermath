# 100-Tool SEO Plan (eggermath.com/tools)

Goal: 100 client-side browser tools under /tools, multilingual (19 locales: en + pt-BR, es, ja, de, fr, ru, ko, it, id, ar, zh-CN, zh-TW, hi, th, vi, tr, pl, nl).
Homepage stays 100% GBA games. Tools are separate SEO landing pages that funnel into games.

Tier legend: ★ Tier 1 (proven 100k+/mo demand class), ◐ Tier 2 (strong 10k-100k), ○ Tier 3 (easy long-tail, cheap to build).

Build rules
- Client-side only. Files never leave the browser (privacy selling point).
- Unique content per page: what it does, how to use, FAQ, examples, schema (WebApplication + FAQPage).
- One canonical page per tool: /tools/<slug>/ ; localized: /<lang>/tools/<slug>/
- Ads around the tool, never covering the interaction area.
- Sitemap + IndexNow per batch.
- Build in batches of 10. Inspect competitor mechanics with REA before each batch.
- Full translation of UI strings from day one; long-form content translated per batch, Tier 1 tools first.
- Arabic = RTL layout support.

## 1. PDF & Documents (18)
1. Merge PDF ★
2. Split PDF ★
3. Compress PDF ★
4. PDF to Word ★
5. Word to PDF ★
6. PDF to JPG ◐
7. JPG to PDF ◐
8. Rotate PDF ○
9. Delete PDF pages ◐
10. Organize PDF (reorder pages) ◐
11. Watermark PDF ○
12. Protect PDF (password) ◐
13. Unlock PDF ◐
14. Sign PDF ◐
15. Add page numbers to PDF ○
16. Extract text from PDF ◐
17. Compare PDF (diff) ○
18. HTML to PDF ◐

## 2. Image & Media (16)
19. Compress image ★
20. Resize image ★
21. Convert image (PNG/JPG/WebP) ★
22. Crop image ◐
23. Rotate / flip image ○
24. HEIC to JPG ◐
25. Image to Base64 ○
26. Base64 to image ○
27. Favicon generator ◐
28. Image to ICO ○
29. SVG to PNG ○
30. SVG optimizer ○
31. Remove EXIF metadata ○
32. Image watermark ○
33. Image to text (OCR) ◐
34. Collage maker ○

## 3. Text (10)
35. Word counter ★
36. Character counter ★
37. Case converter ★
38. Remove duplicate lines ◐
39. Sort lines ◐
40. Text diff / compare ◐
41. Find and replace ○
42. Lorem ipsum generator ★
43. Slug generator ◐
44. Remove line breaks / extra spaces ◐

## 4. Developer & Code (20)
45. JSON formatter / validator ★
46. JSON to CSV ◐
47. CSV to JSON ◐
48. XML formatter ○
49. YAML formatter / validator ○
50. Base64 encoder / decoder ★
51. URL encoder / decoder ◐
52. HTML formatter ○
53. CSS minifier ○
54. JavaScript minifier ○
55. Markdown editor / preview ★
56. Regex tester ★
57. JWT decoder ◐
58. UUID generator ◐
59. Hash generator (MD5/SHA) ◐
60. Cron expression parser ○
61. Unix timestamp converter ★
62. SQL formatter ○
63. Code diff checker ◐
64. TypeScript playground ◐

## 5. Converters & Calculators (14)
65. Unit converter ★
66. Currency converter ★ (rates API)
67. Percentage calculator ★
68. Age calculator ★
69. BMI calculator ★
70. Loan / mortgage calculator ◐
71. Compound interest calculator ◐
72. Date difference calculator ◐
73. Time zone converter ★
74. Number to words ○
75. Roman numerals converter ○
76. Binary / hex / decimal converter ◐
77. Temperature converter ◐
78. GPA calculator ◐

## 6. Generators & Random (8)
79. QR code generator ★
80. Password generator ★
81. Random number generator ◐
82. Dice roller ○
83. Coin flip ○
84. Random name picker / wheel ○
85. Barcode generator ◐
86. Random string generator ○

## 7. Color & Design (6)
87. HEX / RGB converter ◐
88. Color palette generator ◐
89. CSS gradient generator ○
90. Box-shadow generator ○
91. Contrast checker (WCAG) ○
92. Border-radius generator ○

## 8. Web, SEO & Network (8)
93. What is my IP ★
94. Meta tag generator ★
95. Open Graph preview ◐
96. Robots.txt generator ○
97. SERP preview ○
98. Keyword density checker ◐
99. UTM link builder ○
100. Sitemap generator ○

## Top 27 build order (Tier 1 first)
1. JSON formatter
2. Word counter
3. QR code generator
4. Password generator
5. Base64 encoder/decoder
6. Image compressor
7. Image resizer
8. Image converter
9. Merge PDF
10. Split PDF
11. Compress PDF
12. PDF to Word
13. Word to PDF
14. Markdown editor
15. Regex tester
16. Unix timestamp converter
17. Unit converter
18. Percentage calculator
19. Age calculator
20. BMI calculator
21. Time zone converter
22. Currency converter
23. Case converter
24. Lorem ipsum
25. Character counter
26. What is my IP
27. Meta tag generator

## Architecture
```
src/pages/tools/index.astro          -> hub, grouped by category
src/pages/tools/[slug].astro         -> tool page from src/data/tools.js
src/pages/[lang]/tools/index.astro   -> localized hub
src/pages/[lang]/tools/[slug].astro  -> localized tool page
src/data/tools.js                   -> tool registry (slug, category, tier, libs, i18n keys)
src/components/tools/<Tool>.astro    -> one component per tool
src/layouts/ToolLayout.astro         -> head/SEO/ads/schema wrapper
src/data/translations.js            -> shared UI strings (extend per locale)
```

## i18n strategy
- Shared UI strings (~30): Run, Copy, Download, Upload, Reset, Error, etc. -> translations.js
- Per-tool content: title, description, how-to, FAQ -> tools.js with locale maps.
- hreflang: all 19 locales + x-default on every tool page.
- RTL: dir="rtl" for ar.
- Priority: translate Tier 1 tools fully in all locales first; Tier 2/3 get localized UI + title/description, long-form content translated in later passes.
