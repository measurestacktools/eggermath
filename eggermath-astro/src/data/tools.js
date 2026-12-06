// Tool registry for /tools. 100 client-side browser tools.
// UI spec types: textarea | text | number | select | color | checkbox | range | files
// Output types: text | html | image | files

const F = (accept, multiple = false, label = 'Choose files', k = 'files') => ({ k, t: 'files', accept, multiple, label })
const TA = (label = 'Input', ph = '', k = 'input') => ({ k, t: 'textarea', label, ph })
const TX = (k, label, ph = '') => ({ k, t: 'text', label, ph })
const NUM = (k, label, def = 1, min, max, step = 1) => ({ k, t: 'number', label, def, min, max, step })
const SEL = (k, label, opts, def) => ({ k, t: 'select', label, opts, def })
const COL = (k, label, def) => ({ k, t: 'color', label, def })
const CHK = (k, label, def = false) => ({ k, t: 'checkbox', label, def })
const RNG = (k, label, min, max, step, def) => ({ k, t: 'range', label, min, max, step, def })

const T = (slug, title, cat, tier, desc, o = {}) => ({
  slug, title, cat, tier, desc,
  engine: o.engine || slug,
  inputs: o.in || [TA()],
  outputs: o.out || ['text'],
  action: o.action || 'Run',
})

export const TOOL_CATEGORIES = [
  { id: 'pdf', name: 'PDF & Documents', icon: '📄', desc: 'Merge, split, compress, convert and edit PDF files right in your browser.' },
  { id: 'image', name: 'Image & Media', icon: '🖼️', desc: 'Compress, resize, convert, crop and clean up images without uploading them anywhere.' },
  { id: 'text', name: 'Text', icon: '📝', desc: 'Count, clean, compare and transform text instantly.' },
  { id: 'dev', name: 'Developer & Code', icon: '💻', desc: 'Formatters, encoders, validators and playgrounds for everyday development.' },
  { id: 'calc', name: 'Calculators', icon: '🧮', desc: 'Fast everyday calculators for money, health, dates and units.' },
  { id: 'gen', name: 'Generators', icon: '🎲', desc: 'Generate QR codes, passwords, barcodes and random values.' },
  { id: 'color', name: 'Color & Design', icon: '🎨', desc: 'Pick, convert and generate colors and CSS effects.' },
  { id: 'web', name: 'Web & SEO', icon: '🌐', desc: 'Check your IP, build meta tags, preview search results and more.' },
]

export const TOOLS = [
  // ---------- PDF & Documents (18) ----------
  T('merge-pdf', 'Merge PDF', 'pdf', 1, 'Combine several PDF files into one document, in the order you select them.', { in: [F('.pdf,application/pdf', true, 'Select PDF files')], out: ['files'] }),
  T('split-pdf', 'Split PDF', 'pdf', 1, 'Extract a page range from a PDF into a new file.', { in: [F('.pdf,application/pdf'), TX('range', 'Page range', 'e.g. 2-5, 8, 10-12')], out: ['files'] }),
  T('compress-pdf', 'Compress PDF', 'pdf', 1, 'Shrink a PDF file size by rebuilding it with compressed object streams.', { in: [F('.pdf,application/pdf')], out: ['files'] }),
  T('pdf-to-word', 'PDF to Word', 'pdf', 1, 'Extract the text of a PDF into a Word-compatible .doc document.', { in: [F('.pdf,application/pdf')], out: ['files'] }),
  T('word-to-pdf', 'Word to PDF', 'pdf', 1, 'Turn a Word (.docx) document into a clean PDF.', { in: [F('.docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document')], out: ['files'] }),
  T('pdf-to-jpg', 'PDF to JPG', 'pdf', 2, 'Render every page of a PDF as a JPG image.', { in: [F('.pdf,application/pdf'), NUM('scale', 'Render scale', 2, 1, 4, 0.5)], out: ['files'] }),
  T('jpg-to-pdf', 'JPG to PDF', 'pdf', 2, 'Combine JPG or PNG images into a single PDF, one image per page.', { in: [F('image/jpeg,image/png', true, 'Select images')], out: ['files'] }),
  T('rotate-pdf', 'Rotate PDF', 'pdf', 3, 'Rotate every page of a PDF by 90, 180 or 270 degrees.', { in: [F('.pdf,application/pdf'), SEL('angle', 'Rotation', ['90', '180', '270'], '90')], out: ['files'] }),
  T('delete-pdf-pages', 'Delete PDF Pages', 'pdf', 2, 'Remove pages from a PDF by page number or range.', { in: [F('.pdf,application/pdf'), TX('pages', 'Pages to delete', 'e.g. 1, 3-5')], out: ['files'] }),
  T('organize-pdf', 'Organize PDF', 'pdf', 2, 'Reorder the pages of a PDF by typing the new page order.', { in: [F('.pdf,application/pdf'), TX('order', 'New page order', 'e.g. 3,1,2,4-6')], out: ['files'] }),
  T('watermark-pdf', 'Watermark PDF', 'pdf', 3, 'Stamp a text watermark on every page of a PDF.', { in: [F('.pdf,application/pdf'), TX('text', 'Watermark text', 'CONFIDENTIAL'), NUM('size', 'Font size', 40, 8, 120), RNG('opacity', 'Opacity', 0.05, 0.6, 0.05, 0.2)], out: ['files'] }),
  T('protect-pdf', 'Protect PDF', 'pdf', 2, 'Add password protection to a PDF file.', { in: [F('.pdf,application/pdf'), TX('password', 'Password', '')], out: ['files'] }),
  T('unlock-pdf', 'Unlock PDF', 'pdf', 2, 'Remove password protection from a PDF you own.', { in: [F('.pdf,application/pdf'), TX('password', 'Current password', '')], out: ['files'] }),
  T('sign-pdf', 'Sign PDF', 'pdf', 2, 'Draw a signature and place it on the first page of a PDF.', { in: [F('.pdf,application/pdf'), TX('signature', 'Signature text', 'Your name')], out: ['files'] }),
  T('pdf-page-numbers', 'Add Page Numbers to PDF', 'pdf', 3, 'Number every page of a PDF in the corner you choose.', { in: [F('.pdf,application/pdf'), SEL('position', 'Position', ['bottom-center', 'bottom-right', 'top-right'], 'bottom-center')], out: ['files'] }),
  T('extract-pdf-text', 'Extract Text from PDF', 'pdf', 2, 'Pull all selectable text out of a PDF as plain text.', { in: [F('.pdf,application/pdf')], out: ['text'] }),
  T('compare-pdf', 'Compare PDF', 'pdf', 3, 'Compare the text of two PDFs and highlight the differences.', { in: [F('.pdf,application/pdf', true, 'Select two PDF files')], out: ['html'] }),
  T('html-to-pdf', 'HTML to PDF', 'pdf', 2, 'Convert an HTML snippet into a downloadable PDF.', { in: [TA('HTML', '<h1>Hello</h1>')], out: ['files'] }),

  // ---------- Image & Media (16) ----------
  T('compress-image', 'Compress Image', 'image', 1, 'Reduce JPG, PNG or WebP file size with a quality slider, entirely offline.', { in: [F('image/*'), RNG('quality', 'Quality', 0.1, 1, 0.05, 0.7)], out: ['image', 'files'] }),
  T('resize-image', 'Resize Image', 'image', 1, 'Resize an image to exact pixel dimensions or by percentage.', { in: [F('image/*'), NUM('width', 'Width (px)', 0, 1, 12000), NUM('height', 'Height (px)', 0, 1, 12000), CHK('keepRatio', 'Keep aspect ratio', true)], out: ['image', 'files'] }),
  T('convert-image', 'Convert Image', 'image', 1, 'Convert between PNG, JPG and WebP formats in one click.', { in: [F('image/*'), SEL('format', 'Output format', ['image/png', 'image/jpeg', 'image/webp'], 'image/png')], out: ['image', 'files'] }),
  T('crop-image', 'Crop Image', 'image', 2, 'Crop an image to a region by entering its position and size.', { in: [F('image/*'), NUM('x', 'X', 0, 0, 12000), NUM('y', 'Y', 0, 0, 12000), NUM('width', 'Width', 200, 1, 12000), NUM('height', 'Height', 200, 1, 12000)], out: ['image', 'files'] }),
  T('rotate-image', 'Rotate / Flip Image', 'image', 2, 'Rotate an image 90/180/270 degrees or flip it horizontally.', { in: [F('image/*'), SEL('mode', 'Operation', ['rotate-90', 'rotate-180', 'rotate-270', 'flip-h', 'flip-v'], 'rotate-90')], out: ['image', 'files'] }),
  T('heic-to-jpg', 'HEIC to JPG', 'image', 2, 'Convert iPhone HEIC photos to standard JPG in your browser.', { in: [F('.heic,.heif,image/heic,image/heif', true, 'Select HEIC files')], out: ['files'] }),
  T('image-to-base64', 'Image to Base64', 'image', 3, 'Turn an image file into a Base64 data URL you can paste into CSS or HTML.', { in: [F('image/*')], out: ['text'] }),
  T('base64-to-image', 'Base64 to Image', 'image', 3, 'Decode a Base64 string back into a downloadable image.', { in: [TA('Base64 or data URL', 'data:image/png;base64,...')], out: ['image', 'files'] }),
  T('favicon-generator', 'Favicon Generator', 'image', 2, 'Generate a full favicon set (16, 32, 48, 180, 192, 512 px) from one image.', { in: [F('image/*')], out: ['files'] }),
  T('image-to-ico', 'Image to ICO', 'image', 3, 'Convert a PNG or JPG into a Windows .ico file.', { in: [F('image/*')], out: ['files'] }),
  T('svg-to-png', 'SVG to PNG', 'image', 3, 'Rasterize an SVG file into a transparent PNG at the size you choose.', { in: [F('.svg,image/svg+xml'), NUM('size', 'Output size (px)', 512, 16, 4096)], out: ['image', 'files'] }),
  T('svg-optimizer', 'SVG Optimizer', 'image', 3, 'Minify and clean up SVG markup.', { in: [TA('SVG code', '<svg ...>')], out: ['text'] }),
  T('remove-exif', 'Remove EXIF Metadata', 'image', 3, 'Strip camera, GPS and other metadata from a photo by re-encoding it.', { in: [F('image/*')], out: ['image', 'files'] }),
  T('watermark-image', 'Watermark Image', 'image', 3, 'Add a text watermark to an image and download the result.', { in: [F('image/*'), TX('text', 'Watermark text', '© eggermath.com'), RNG('opacity', 'Opacity', 0.1, 1, 0.05, 0.5)], out: ['image', 'files'] }),
  T('image-to-text', 'Image to Text (OCR)', 'image', 2, 'Extract text from an image with a browser OCR engine.', { in: [F('image/*'), SEL('lang', 'Language', ['eng', 'spa', 'fra', 'deu', 'por', 'ita', 'rus', 'ara', 'hin', 'jpn', 'kor', 'chi_sim'], 'eng')], out: ['text'], action: 'Extract text' }),
  T('collage-maker', 'Collage Maker', 'image', 3, 'Combine up to 9 images into a grid collage.', { in: [F('image/*', true, 'Select images'), SEL('cols', 'Columns', ['2', '3'], '2'), NUM('gap', 'Gap (px)', 8, 0, 40), COL('bg', 'Background', '#ffffff')], out: ['image', 'files'] }),

  // ---------- Text (10) ----------
  T('word-counter', 'Word Counter', 'text', 1, 'Count words, characters, sentences and lines, and estimate reading time.', { in: [TA('Your text', 'Paste or type text...')], out: ['html'] }),
  T('character-counter', 'Character Counter', 'text', 1, 'Count characters with and without spaces, plus letters, digits and punctuation.', { in: [TA('Your text', 'Paste or type text...')], out: ['html'] }),
  T('case-converter', 'Case Converter', 'text', 1, 'Switch text between UPPER CASE, lower case, Title Case, Sentence case and more.', { in: [TA(), SEL('mode', 'Case', ['upper', 'lower', 'title', 'sentence', 'camel', 'snake', 'kebab', 'alternating'], 'upper')] }),
  T('remove-duplicate-lines', 'Remove Duplicate Lines', 'text', 2, 'Deduplicate a list of lines while keeping the first occurrence.', { in: [TA('One item per line', 'apple\nbanana\napple')] }),
  T('sort-lines', 'Sort Lines', 'text', 2, 'Sort lines alphabetically, numerically, by length or in reverse.', { in: [TA('One item per line', 'banana\napple\ncherry'), SEL('mode', 'Sort', ['asc', 'desc', 'numeric', 'length', 'reverse'], 'asc')] }),
  T('text-diff', 'Text Diff', 'text', 2, 'Compare two blocks of text and highlight what changed.', { in: [{ k: 'a', t: 'textarea', label: 'Original', ph: '' }, { k: 'b', t: 'textarea', label: 'Changed', ph: '' }], out: ['html'] }),
  T('find-replace', 'Find & Replace', 'text', 3, 'Find and replace text, with optional regular expression and case matching.', { in: [TA(), TX('find', 'Find', ''), TX('replace', 'Replace with', ''), CHK('regex', 'Regular expression', false), CHK('caseSensitive', 'Case sensitive', false)] }),
  T('lorem-ipsum', 'Lorem Ipsum Generator', 'text', 1, 'Generate placeholder paragraphs, sentences or words.', { in: [NUM('count', 'Amount', 3, 1, 50), SEL('unit', 'Unit', ['paragraphs', 'sentences', 'words'], 'paragraphs')] }),
  T('slug-generator', 'Slug Generator', 'text', 2, 'Turn any title into a clean, URL-safe slug.', { in: [TA('Title', 'My Awesome Blog Post!')] }),
  T('remove-line-breaks', 'Remove Line Breaks', 'text', 2, 'Collapse line breaks and extra spaces into clean single-spaced text.', { in: [TA(), SEL('mode', 'Mode', ['single-space', 'no-space', 'trim-lines'], 'single-space')] }),

  // ---------- Developer & Code (20) ----------
  T('json-formatter', 'JSON Formatter', 'dev', 1, 'Format, validate and minify JSON with clear error messages.', { in: [TA('JSON', '{"hello":"world"}'), SEL('indent', 'Indent', ['2', '4', '0'], '2')] }),
  T('json-to-csv', 'JSON to CSV', 'dev', 2, 'Convert an array of JSON objects into a CSV table.', { in: [TA('JSON array', '[{"name":"A","age":1}]')] }),
  T('csv-to-json', 'CSV to JSON', 'dev', 2, 'Convert a CSV table into a JSON array of objects.', { in: [TA('CSV', 'name,age\nA,1'), SEL('delimiter', 'Delimiter', [',', ';', '\\t'], ',')] }),
  T('xml-formatter', 'XML Formatter', 'dev', 3, 'Pretty-print or validate XML markup.', { in: [TA('XML', '<root><item>1</item></root>'), SEL('indent', 'Indent', ['2', '4'], '2')] }),
  T('yaml-formatter', 'YAML Formatter', 'dev', 3, 'Validate and re-indent YAML, or convert it to JSON.', { in: [TA('YAML', 'name: eggermath\nitems:\n  - gba'), SEL('out', 'Output', ['yaml', 'json'], 'yaml')] }),
  T('base64', 'Base64 Encoder / Decoder', 'dev', 1, 'Encode text or files to Base64 and decode Base64 back to text.', { in: [TA('Text', 'Hello world'), SEL('mode', 'Mode', ['encode', 'decode'], 'encode')] }),
  T('url-encode', 'URL Encoder / Decoder', 'dev', 2, 'Percent-encode or decode URLs and query strings.', { in: [TA('Text', 'https://example.com/?q=hello world'), SEL('mode', 'Mode', ['encode', 'decode', 'encode-component', 'decode-component'], 'encode')] }),
  T('html-formatter', 'HTML Formatter', 'dev', 3, 'Indent and tidy messy HTML markup.', { in: [TA('HTML', '<div><p>hi</p></div>'), SEL('indent', 'Indent', ['2', '4'], '2')] }),
  T('css-minifier', 'CSS Minifier', 'dev', 3, 'Compress CSS by removing comments and extra whitespace.', { in: [TA('CSS', 'body { color: red; }')] }),
  T('js-minifier', 'JavaScript Minifier', 'dev', 3, 'Strip comments and extra whitespace from JavaScript.', { in: [TA('JavaScript', 'function hi () { return 1; }')] }),
  T('markdown-editor', 'Markdown Editor', 'dev', 1, 'Write Markdown and see the rendered HTML preview live.', { in: [TA('Markdown', '# Hello\n\n**Bold** text')], out: ['html', 'text'] }),
  T('regex-tester', 'Regex Tester', 'dev', 1, 'Test a regular expression against text and see every match highlighted.', { in: [TX('pattern', 'Pattern', '\\b\\w+@\\w+\\.\\w+'), TX('flags', 'Flags', 'gi'), TA('Test text', 'Contact me@example.com')], out: ['html'] }),
  T('jwt-decoder', 'JWT Decoder', 'dev', 2, 'Decode the header and payload of a JSON Web Token (no verification).', { in: [TA('JWT', 'eyJhbGciOi...')], out: ['html'] }),
  T('uuid-generator', 'UUID Generator', 'dev', 2, 'Generate random v4 UUIDs, one or many at once.', { in: [NUM('count', 'How many', 5, 1, 100), CHK('upper', 'Uppercase', false)] }),
  T('hash-generator', 'Hash Generator', 'dev', 2, 'Generate MD5, SHA-1, SHA-256, SHA-384 and SHA-512 hashes of text.', { in: [TA('Text', 'hello')], out: ['html'] }),
  T('cron-parser', 'Cron Expression Parser', 'dev', 3, 'Explain a cron schedule in plain English and preview the next run times.', { in: [TX('cron', 'Cron expression', '*/5 * * * *')], out: ['html'] }),
  T('timestamp-converter', 'Unix Timestamp Converter', 'dev', 1, 'Convert between Unix timestamps and human-readable dates, in any time zone.', { in: [TX('value', 'Timestamp or date', '1700000000'), SEL('tz', 'Time zone', ['local', 'UTC'], 'local')], out: ['html'] }),
  T('sql-formatter', 'SQL Formatter', 'dev', 3, 'Pretty-print SQL queries with proper indentation.', { in: [TA('SQL', 'select * from users where id=1')] }),
  T('code-diff', 'Code Diff Checker', 'dev', 2, 'Compare two code snippets line by line.', { in: [{ k: 'a', t: 'textarea', label: 'Original', ph: '' }, { k: 'b', t: 'textarea', label: 'Changed', ph: '' }], out: ['html'] }),
  T('typescript-playground', 'TypeScript Playground', 'dev', 2, 'Transpile TypeScript to JavaScript instantly in your browser.', { in: [TA('TypeScript', 'const n: number = 1;')], out: ['text'] }),

  // ---------- Calculators (14) ----------
  T('unit-converter', 'Unit Converter', 'calc', 1, 'Convert length, weight, temperature, area, volume, speed and data units.', { in: [NUM('value', 'Value', 1), SEL('type', 'Category', ['length', 'weight', 'temperature', 'area', 'volume', 'speed', 'data'], 'length'), TX('from', 'From unit', 'm, kg, c, mb...'), TX('to', 'To unit', 'km, lb, f, gb...')] }),
  T('currency-converter', 'Currency Converter', 'calc', 1, 'Convert between world currencies with live exchange rates.', { in: [NUM('amount', 'Amount', 100), TX('from', 'From', 'USD'), TX('to', 'To', 'EUR')], action: 'Convert' }),
  T('percentage-calculator', 'Percentage Calculator', 'calc', 1, 'Work out percentages: X% of Y, what percent X is of Y, and percent change.', { in: [NUM('x', 'X', 25), NUM('y', 'Y', 200), SEL('mode', 'Mode', ['percent-of', 'is-what-percent', 'change'], 'percent-of')] }),
  T('age-calculator', 'Age Calculator', 'calc', 1, 'Calculate your exact age in years, months, days and total days.', { in: [{ k: 'date', t: 'text', label: 'Date of birth', ph: 'YYYY-MM-DD' }] }),
  T('bmi-calculator', 'BMI Calculator', 'calc', 1, 'Calculate body mass index and see the category.', { in: [NUM('weight', 'Weight (kg)', 70, 1, 500, 0.1), NUM('height', 'Height (cm)', 175, 50, 300)] }),
  T('loan-calculator', 'Loan / Mortgage Calculator', 'calc', 2, 'Estimate monthly payments and total interest for a loan.', { in: [NUM('amount', 'Loan amount', 100000, 0, 1e12, 100), NUM('rate', 'Annual rate (%)', 5, 0, 100, 0.1), NUM('years', 'Term (years)', 5, 0.5, 50, 0.5)] }),
  T('compound-interest', 'Compound Interest Calculator', 'calc', 2, 'Project savings growth with compounding contributions.', { in: [NUM('principal', 'Starting amount', 1000, 0, 1e12, 100), NUM('rate', 'Annual rate (%)', 7, 0, 100, 0.1), NUM('years', 'Years', 10, 0.5, 100, 0.5), NUM('monthly', 'Monthly contribution', 100, 0, 1e9, 10)] }),
  T('date-difference', 'Date Difference Calculator', 'calc', 2, 'Count days, weeks, months and years between two dates.', { in: [{ k: 'start', t: 'text', label: 'Start date', ph: 'YYYY-MM-DD' }, { k: 'end', t: 'text', label: 'End date', ph: 'YYYY-MM-DD' }] }),
  T('timezone-converter', 'Time Zone Converter', 'calc', 1, 'Convert a time between any two world time zones.', { in: [TX('date', 'Date and time', '2026-01-01T12:00'), TX('from', 'From (IANA)', 'America/New_York'), TX('to', 'To (IANA)', 'Europe/Berlin')] }),
  T('number-to-words', 'Number to Words', 'calc', 3, 'Spell out a number in English words.', { in: [TX('n', 'Number', '1234')] }),
  T('roman-numerals', 'Roman Numerals Converter', 'calc', 3, 'Convert between Roman numerals and regular numbers.', { in: [TX('n', 'Number or numeral', 'MCMXCIV'), SEL('mode', 'Mode', ['to-roman', 'from-roman'], 'from-roman')] }),
  T('binary-converter', 'Binary / Hex Converter', 'calc', 2, 'Convert numbers between binary, octal, decimal and hexadecimal.', { in: [TX('n', 'Number', '255'), SEL('from', 'From base', ['10', '2', '8', '16'], '10'), SEL('to', 'To base', ['2', '8', '10', '16'], '2')] }),
  T('temperature-converter', 'Temperature Converter', 'calc', 2, 'Convert between Celsius, Fahrenheit and Kelvin.', { in: [NUM('value', 'Temperature', 25), SEL('from', 'From', ['C', 'F', 'K'], 'C'), SEL('to', 'To', ['C', 'F', 'K'], 'F')] }),
  T('gpa-calculator', 'GPA Calculator', 'calc', 2, 'Calculate your GPA from course grades and credit hours.', { in: [TA('One course per line: grade, credits', 'A,3\nB+,4\nA-,3'), SEL('scale', 'Scale', ['4.0', '5.0'], '4.0')] }),

  // ---------- Generators (8) ----------
  T('qr-code', 'QR Code Generator', 'gen', 1, 'Create a QR code for a link, text, Wi-Fi or contact card and download it as PNG.', { in: [TA('Content', 'https://www.eggermath.com'), NUM('size', 'Size (px)', 320, 64, 2048), SEL('level', 'Error correction', ['M', 'L', 'Q', 'H'], 'M')], out: ['image'] }),
  T('password-generator', 'Password Generator', 'gen', 1, 'Generate strong random passwords with the options you want.', { in: [NUM('length', 'Length', 16, 4, 128), CHK('upper', 'Uppercase (A-Z)', true), CHK('lower', 'Lowercase (a-z)', true), CHK('digits', 'Digits (0-9)', true), CHK('symbols', 'Symbols (!@#$)', true), NUM('count', 'How many', 3, 1, 20)], out: ['text'] }),
  T('random-number', 'Random Number Generator', 'gen', 2, 'Pick random numbers in a range, with or without repeats.', { in: [NUM('min', 'Minimum', 1), NUM('max', 'Maximum', 100), NUM('count', 'How many', 1, 1, 1000), CHK('unique', 'Unique numbers', false)] }),
  T('dice-roller', 'Dice Roller', 'gen', 3, 'Roll D4, D6, D8, D10, D12, D20 or D100 dice.', { in: [SEL('sides', 'Die', ['4', '6', '8', '10', '12', '20', '100'], '6'), NUM('count', 'How many dice', 2, 1, 20)] }),
  T('coin-flip', 'Coin Flip', 'gen', 3, 'Flip a coin (or a hundred) and see heads and tails totals.', { in: [NUM('count', 'Flips', 1, 1, 1000)] }),
  T('name-picker', 'Random Name Picker', 'gen', 3, 'Pick random winners from a list of names.', { in: [TA('Names, one per line', 'Alice\nBob\nCarol'), NUM('count', 'Winners', 1, 1, 100), CHK('unique', 'No repeats', true)] }),
  T('barcode', 'Barcode Generator', 'gen', 2, 'Generate CODE128, EAN-13, UPC and other barcodes.', { in: [TX('value', 'Value', '123456789012'), SEL('format', 'Format', ['CODE128', 'EAN13', 'UPC', 'CODE39', 'ITF14'], 'CODE128')], out: ['image'] }),
  T('random-string', 'Random String Generator', 'gen', 3, 'Generate random strings, tokens or IDs.', { in: [NUM('length', 'Length', 24, 1, 256), NUM('count', 'How many', 5, 1, 100), CHK('symbols', 'Include symbols', false)] }),

  // ---------- Color & Design (6) ----------
  T('hex-rgb', 'HEX / RGB Converter', 'color', 2, 'Convert colors between HEX, RGB and HSL.', { in: [TX('color', 'Color', '#2563eb')], out: ['html'] }),
  T('palette-generator', 'Color Palette Generator', 'color', 2, 'Generate harmonious palettes (complementary, analogous, triadic) from a base color.', { in: [COL('base', 'Base color', '#2563eb'), SEL('scheme', 'Scheme', ['analogous', 'complementary', 'triadic', 'tetradic', 'monochrome'], 'analogous')], out: ['html'] }),
  T('gradient-generator', 'CSS Gradient Generator', 'color', 3, 'Design a linear or radial gradient and copy the CSS.', { in: [COL('a', 'Color A', '#2563eb'), COL('b', 'Color B', '#93c5fd'), SEL('dir', 'Direction', ['to right', 'to bottom', 'to bottom right', '135deg'], 'to right'), SEL('type', 'Type', ['linear', 'radial'], 'linear')], out: ['html', 'text'] }),
  T('box-shadow', 'Box Shadow Generator', 'color', 3, 'Tune a CSS box-shadow and copy the code.', { in: [NUM('x', 'Offset X', 0, -100, 100), NUM('y', 'Offset Y', 8, -100, 100), NUM('blur', 'Blur', 20, 0, 200), NUM('spread', 'Spread', 0, -100, 100), COL('color', 'Color', '#2563eb'), RNG('opacity', 'Opacity', 0.05, 1, 0.05, 0.25)], out: ['html', 'text'] }),
  T('contrast-checker', 'Contrast Checker', 'color', 3, 'Check WCAG contrast between text and background colors.', { in: [COL('fg', 'Text color', '#1e3a8a'), COL('bg', 'Background', '#ffffff')], out: ['html'] }),
  T('border-radius', 'Border Radius Generator', 'color', 3, 'Create CSS border-radius values (including blob shapes) and copy them.', { in: [NUM('tl', 'Top left', 16, 0, 200), NUM('tr', 'Top right', 16, 0, 200), NUM('br', 'Bottom right', 16, 0, 200), NUM('bl', 'Bottom left', 16, 0, 200)], out: ['html', 'text'] }),

  // ---------- Web, SEO & Network (8) ----------
  T('what-is-my-ip', 'What Is My IP', 'web', 1, 'See your public IP address, browser and screen details.', { in: [], out: ['html'], action: 'Check my IP' }),
  T('meta-tag-generator', 'Meta Tag Generator', 'web', 1, 'Generate title, description, Open Graph and Twitter meta tags.', { in: [TX('title', 'Page title', 'My page'), TX('desc', 'Description', 'What this page is about'), TX('url', 'URL', 'https://www.eggermath.com'), TX('image', 'Image URL', 'https://www.eggermath.com/og.png')], out: ['text'] }),
  T('og-preview', 'Open Graph Preview', 'web', 2, 'Preview how your link looks when shared on social media.', { in: [TX('title', 'Title', 'EggerMath'), TX('desc', 'Description', 'Play GBA games online'), TX('url', 'URL', 'https://www.eggermath.com'), TX('image', 'Image URL', '')], out: ['html'] }),
  T('robots-txt', 'Robots.txt Generator', 'web', 3, 'Build a robots.txt with allow/disallow rules and a sitemap line.', { in: [TX('sitemap', 'Sitemap URL', 'https://www.eggermath.com/sitemap.xml'), TX('disallow', 'Disallow paths (comma separated)', '/api/')] }),
  T('serp-preview', 'SERP Preview', 'web', 3, 'Preview how a page will appear in Google search results.', { in: [TX('title', 'Title', 'EggerMath'), TX('url', 'URL', 'https://www.eggermath.com'), TX('desc', 'Description', 'Play GBA games online for free.')], out: ['html'] }),
  T('keyword-density', 'Keyword Density Checker', 'web', 2, 'See the most frequent words and phrases in your content.', { in: [TA('Content', 'Paste your article...'), NUM('top', 'Top results', 20, 5, 100)], out: ['html'] }),
  T('utm-builder', 'UTM Link Builder', 'web', 3, 'Build campaign URLs with UTM parameters.', { in: [TX('url', 'URL', 'https://www.eggermath.com'), TX('source', 'Source', 'google'), TX('medium', 'Medium', 'cpc'), TX('campaign', 'Campaign', 'launch')] }),
  T('sitemap-generator', 'Sitemap Generator', 'web', 3, 'Build an XML sitemap from a list of URLs.', { in: [TA('URLs, one per line', 'https://www.eggermath.com/\nhttps://www.eggermath.com/castlevania-aria-of-sorrow')] }),
]

export const TOOL_MAP = Object.fromEntries(TOOLS.map(t => [t.slug, t]))
export const toolsByCategory = (id) => TOOLS.filter(t => t.cat === id)
export const categoryById = (id) => TOOL_CATEGORIES.find(c => c.id === id)
