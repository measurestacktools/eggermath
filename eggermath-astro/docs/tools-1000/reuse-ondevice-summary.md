# Open-source reuse audit for the 946 on-device tools

Merged audit date: 2026-12-26. Source list: `tools-ondevice.csv` (946 tools). Matching is by normalized tool name; when duplicate audit rows existed, the strongest reusable verdict was retained.

## Verdict totals

| Verdict | Tools |
|---|---:|
| reuse | 340 |
| embed-only | 51 |
| build-trivial | 408 |
| api-only | 24 |
| no-oss | 123 |

## Meaning of verdicts

- **reuse:** a verified GitHub project with a permissive license and a browser-runnable implementation.
- **embed-only:** a library/project can be embedded, but should not be copied/forked wholesale (license or architecture constraints in notes).
- **build-trivial:** no notable library is required; implement the known formula/template/algorithm locally.
- **api-only:** the known implementation needs a server/API, so it is outside the strict on-device-only rule.
- **no-oss:** no suitable reusable GitHub implementation was verified.
- **not-audited:** no matching audit row was found (should normally be zero; listed here for transparency).

## Tools by category and verdict

| Category | Reuse | Embed-only | Build-trivial | API-only | No OSS | Not audited |
|---|---:|---:|---:|---:|---:|---:|
| Calculators | 11 | 0 | 41 | 0 | 0 | 0 |
| Converters | 36 | 0 | 5 | 0 | 0 | 0 |
| Design | 8 | 0 | 38 | 0 | 0 | 0 |
| Developer | 73 | 7 | 0 | 0 | 25 | 0 |
| Education | 4 | 1 | 30 | 3 | 5 | 0 |
| Finance | 9 | 0 | 30 | 2 | 0 | 0 |
| Fun | 1 | 0 | 38 | 0 | 0 | 0 |
| Generators | 16 | 1 | 55 | 0 | 0 | 0 |
| Health | 0 | 0 | 48 | 0 | 3 | 0 |
| Image | 8 | 0 | 0 | 0 | 0 | 0 |
| Image & Media | 47 | 25 | 0 | 0 | 4 | 0 |
| Media | 30 | 7 | 0 | 0 | 7 | 0 |
| PDF | 66 | 3 | 0 | 16 | 2 | 0 |
| SEO | 2 | 0 | 42 | 3 | 0 | 0 |
| Security | 9 | 0 | 5 | 0 | 0 | 0 |
| Text | 16 | 7 | 0 | 0 | 75 | 0 |
| Utility | 4 | 0 | 76 | 0 | 2 | 0 |

## Reusable / embeddable tools

The CSV file `reuse-ondevice-master.csv` contains every tool. The following are the `reuse` and `embed-only` rows, sorted by estimated searches.

- **Word Counter** (Text) — natural · MIT · 10,877★ · embed-only · https://github.com/NaturalNode/natural
- **JSON Formatter** (Developer) — Prettier · MIT · 52,857★ · reuse · https://github.com/prettier/prettier
- **Mortgage Calculator** (Finance) — finance.js · MIT · 1,270★ · reuse · https://github.com/ebradyjobory/finance.js
- **QR Code Generator** (Developer) — QR Code generator (Nayuki) · MIT · 6,878★ · reuse · https://github.com/nayuki/QR-Code-generator
- **Scientific Calculator** (Calculators) — mathjs · Apache-2.0 · 15,117★ · reuse · https://github.com/josdejong/mathjs
- **EMI Calculator** (Finance) — finance.js · MIT · 1,270★ · reuse · https://github.com/ebradyjobory/finance.js
- **Unit Converter** (Converters) — convert-units · MIT · 854★ · reuse · https://github.com/convert-units/convert-units
- **Merge PDF** (PDF) — pdf-lib · MIT · 8,731★ · reuse · https://github.com/Hopding/pdf-lib
- **Compress PDF** (PDF) — pdf-lib · MIT · 8,731★ · reuse · https://github.com/Hopding/pdf-lib
- **Base64 Decode Text** (Developer) — js-base64 · BSD-3-Clause · 4,361★ · reuse · https://github.com/dankogai/js-base64
- **Case Converter** (Text) — change-case · MIT · 2,408★ · reuse · https://github.com/blakeembrey/change-case
- **Celsius to Fahrenheit Converter** (Converters) — convert-units · MIT · 854★ · reuse · https://github.com/convert-units/convert-units
- **Compound Interest Calculator** (Finance) — finance.js · MIT · 1,270★ · reuse · https://github.com/ebradyjobory/finance.js
- **CSV to JSON Converter** (Developer) — PapaParse · MIT · 13,622★ · reuse · https://github.com/mholt/PapaParse
- **Emoji Search** (Developer) — emoji-picker-element · Apache-2.0 · 1,764★ · embed-only · https://github.com/nolanlawson/emoji-picker-element
- **HTML Formatter** (Developer) — Prettier · MIT · 52,857★ · reuse · https://github.com/prettier/prettier
- **Loan Calculator** (Finance) — finance.js · MIT · 1,270★ · reuse · https://github.com/ebradyjobory/finance.js
- **Miles to Kilometers Converter** (Converters) — convert-units · MIT · 854★ · reuse · https://github.com/convert-units/convert-units
- **MP3 Cutter** (Media) — wavesurfer.js · BSD-3-Clause · 10,521★ · reuse · https://github.com/katspaugh/wavesurfer.js
- **Online Piano Keyboard** (Media) — Tone.js · MIT · 15,162★ · reuse · https://github.com/Tonejs/Tone.js
- **UUID Generator** (Developer) — uuid · MIT · 15,346★ · reuse · https://github.com/uuidjs/uuid
- **JSON to CSV Converter** (Developer) — PapaParse · MIT · 13,622★ · reuse · https://github.com/mholt/PapaParse
- **Time Zone Converter** (Converters) — luxon · MIT · 16,460★ · reuse · https://github.com/moment/luxon
- **Video Compressor** (Media) — ffmpeg.wasm · MIT · 18,118★ · embed-only · https://github.com/ffmpegwasm/ffmpeg.wasm
- **Compress Image** (Image) — browser-image-compression · MIT · 1,724★ · reuse · https://github.com/Donaldcwl/browser-image-compression
- **Fahrenheit to Celsius Converter** (Converters) — convert-units · MIT · 854★ · reuse · https://github.com/convert-units/convert-units
- **Fraction Calculator** (Calculators) — Fraction.js · MIT · 696★ · reuse · https://github.com/rawify/Fraction.js
- **KG to LBS Converter** (Converters) — convert-units · MIT · 854★ · reuse · https://github.com/convert-units/convert-units
- **Kilometers to Miles Converter** (Converters) — convert-units · MIT · 854★ · reuse · https://github.com/convert-units/convert-units
- **Base64 Encode Text** (Developer) — js-base64 · BSD-3-Clause · 4,361★ · reuse · https://github.com/dankogai/js-base64
- **Hex to RGB Color Converter** (Developer) — Colord · MIT · 1,914★ · reuse · https://github.com/omgovich/colord
- **SHA256 Hash Generator** (Developer) — CryptoJS · MIT · 16,389★ · reuse · https://github.com/brix/crypto-js
- **SQL Formatter** (Developer) — sql-formatter · MIT · 2,905★ · reuse · https://github.com/sql-formatter-org/sql-formatter
- **XML Formatter** (Developer) — @prettier/plugin-xml · MIT · 277★ · reuse · https://github.com/prettier/plugin-xml
- **APA Citation Generator** (Text) — Citation.js · MIT · 218★ · reuse · https://github.com/citation-js/citation-js
- **Audio Converter** (Media) — ffmpeg.wasm · MIT · 18,118★ · embed-only · https://github.com/ffmpegwasm/ffmpeg.wasm
- **Car Loan Calculator** (Finance) — finance.js · MIT · 1,270★ · reuse · https://github.com/ebradyjobory/finance.js
- **Cups to Grams Converter** (Converters) — convert-units · MIT · 854★ · reuse · https://github.com/convert-units/convert-units
- **Equation Solver** (Calculators) — nerdamer · Apache-2.0 · 568★ · reuse · https://github.com/jiggzson/nerdamer
- **Guitar Tuner** (Media) — pitchy · 0BSD · 144★ · reuse · https://github.com/ianprime0509/pitchy
- **Inches to CM Converter** (Converters) — convert-units · MIT · 854★ · reuse · https://github.com/convert-units/convert-units
- **Investment Calculator** (Finance) — finance.js · MIT · 1,270★ · reuse · https://github.com/ebradyjobory/finance.js
- **JWT Decoder** (Developer) — jwt-decode · MIT · 3,400★ · reuse · https://github.com/auth0/jwt-decode
- **LBS to KG Converter** (Converters) — convert-units · MIT · 854★ · reuse · https://github.com/convert-units/convert-units
- **Lorem Ipsum Generator** (Text) — Faker · MIT · 15,593★ · reuse · https://github.com/faker-js/faker
- **MD5 Hash Generator** (Developer) — CryptoJS · MIT · 16,389★ · reuse · https://github.com/brix/crypto-js
- **Metronome** (Media) — Tone.js · MIT · 15,162★ · reuse · https://github.com/Tonejs/Tone.js
- **PDF to JPG** (PDF) — PDF.js · Apache-2.0 · 54,325★ · reuse · https://github.com/mozilla/pdf.js
- **RGB to Hex Color Converter** (Developer) — Colord · MIT · 1,914★ · reuse · https://github.com/omgovich/colord
- **Screen Recorder** (Media) — RecordRTC · MIT · 6,911★ · reuse · https://github.com/muaz-khan/RecordRTC
- **Unix Timestamp Converter** (Developer) — Day.js · MIT · 48,611★ · reuse · https://github.com/iamkun/dayjs
- **Uppercase Converter** (Text) — change-case · MIT · 2,408★ · reuse · https://github.com/blakeembrey/change-case
- **Resize Image** (Image) — pica · MIT · 4,165★ · reuse · https://github.com/nodeca/pica
- **CM to Inches Converter** (Converters) — convert-units · MIT · 854★ · reuse · https://github.com/convert-units/convert-units
- **Fake Name Generator** (Developer) — Faker · MIT · 15,593★ · reuse · https://github.com/faker-js/faker
- **Grams to Cups Converter** (Converters) — convert-units · MIT · 854★ · reuse · https://github.com/convert-units/convert-units
- **JavaScript Formatter** (Developer) — Prettier · MIT · 52,857★ · reuse · https://github.com/prettier/prettier
- **JSON Viewer Online** (Developer) — react-json-view · MIT · 425★ · embed-only · https://github.com/uiwjs/react-json-view
- **Lowercase Converter** (Text) — change-case · MIT · 2,408★ · reuse · https://github.com/blakeembrey/change-case
- **MLA Citation Generator** (Text) — Citation.js · MIT · 218★ · reuse · https://github.com/citation-js/citation-js
- **Video to GIF Maker** (Media) — gifenc · MIT · 746★ · reuse · https://github.com/mattdesl/gifenc
- **Word to PDF** (PDF) — mammoth.js · BSD-2-Clause · 6,373★ · reuse · https://github.com/mwilliamson/mammoth.js
- **XML to JSON Converter** (Developer) — fast-xml-parser · MIT · 3,154★ · reuse · https://github.com/NaturalIntelligence/fast-xml-parser
- **Image to PDF** (PDF) — pdf-lib · MIT · 8,731★ · reuse · https://github.com/Hopding/pdf-lib
- **Online Calculator** (Calculators) — mathjs · Apache-2.0 · 15,117★ · reuse · https://github.com/josdejong/mathjs
- **Barcode Generator Online** (Developer) — JsBarcode · MIT · 5,905★ · reuse · https://github.com/lindell/JsBarcode
- **CSS Formatter** (Developer) — Prettier · MIT · 52,857★ · reuse · https://github.com/prettier/prettier
- **Feet to Meters Converter** (Converters) — convert-units · MIT · 854★ · reuse · https://github.com/convert-units/convert-units
- **JSON to XML Converter** (Developer) — fast-xml-parser · MIT · 3,154★ · reuse · https://github.com/NaturalIntelligence/fast-xml-parser
- **Merge PDF files** (PDF) — pdf-lib · MIT · 8,731★ · reuse · https://github.com/Hopding/pdf-lib
- **Secure Password Generator** (Developer) — nanoid · MIT · 27,148★ · reuse · https://github.com/ai/nanoid
- **Spelling Checker** (Generators) — nspell · MIT · 300★ · embed-only · https://github.com/wooorm/nspell
- **Spinning Prize Wheel** (Utility) — spin-wheel · MIT · 351★ · reuse · https://github.com/CrazyTim/spin-wheel
- **Title Case Converter** (Text) — change-case · MIT · 2,408★ · reuse · https://github.com/blakeembrey/change-case
- **Video Trimmer** (Media) — ffmpeg.wasm · MIT · 18,118★ · embed-only · https://github.com/ffmpegwasm/ffmpeg.wasm
- **Voice Recorder** (Media) — RecordRTC · MIT · 6,911★ · reuse · https://github.com/muaz-khan/RecordRTC
- **WiFi QR Code Generator** (Generators) — node-qrcode · MIT · 8,197★ · reuse · https://github.com/soldair/node-qrcode
- **Word Unscrambler** (Text) — english-words · Unlicense · 12,372★ · embed-only · https://github.com/dwyl/english-words
- **XML Validator** (Developer) — fast-xml-parser · MIT · 3,154★ · reuse · https://github.com/NaturalIntelligence/fast-xml-parser
- **Split PDF** (PDF) — pdf-lib · MIT · 8,731★ · reuse · https://github.com/Hopding/pdf-lib
- **PNG to JPG** (Image) — Compressor.js · MIT · 5,786★ · reuse · https://github.com/fengyuanchen/compressorjs
- **Sentence Case Converter** (Text) — change-case · MIT · 2,408★ · reuse · https://github.com/blakeembrey/change-case
- **JPG to PNG** (Image) — Compressor.js · MIT · 5,786★ · reuse · https://github.com/fengyuanchen/compressorjs
- **Anagram Finder** (Text) — english-words · Unlicense · 12,372★ · embed-only · https://github.com/dwyl/english-words
- **Online Photo Editor** (Design) — fabric.js · MIT · 31,605★ · reuse · https://github.com/fabricjs/fabric.js
- **Image to Text** (Image) — Tesseract.js · Apache-2.0 · 38,920★ · reuse · https://github.com/naptha/tesseract.js
- **Audio Trimmer** (Media) — wavesurfer.js · BSD-3-Clause · 10,521★ · reuse · https://github.com/katspaugh/wavesurfer.js
- **Bcrypt Hash Generator** (Developer) — bcrypt.js · BSD-3-Clause · 3,797★ · reuse · https://github.com/dcodeIO/bcrypt.js
- **CSS Minifier** (Developer) — clean-css · MIT · 4,194★ · reuse · https://github.com/clean-css/clean-css
- **Drum Pad** (Media) — Tone.js · MIT · 15,162★ · reuse · https://github.com/Tonejs/Tone.js
- **Emoji Keyboard** (Utility) — emoji-picker-react · MIT · 1,482★ · reuse · https://github.com/ealush/emoji-picker-react
- **HTML to Markdown Converter** (Developer) — Turndown · MIT · 11,558★ · reuse · https://github.com/mixmark-io/turndown
- **JSON to YAML Converter** (Developer) — js-yaml · MIT · 6,642★ · reuse · https://github.com/nodeca/js-yaml
- **Keyword Extractor** (Generators) — keyword-extractor · MIT · 203★ · reuse · https://github.com/michaeldelorenzo/keyword-extractor
- **Meters to Feet Converter** (Converters) — convert-units · MIT · 854★ · reuse · https://github.com/convert-units/convert-units
- **Random Name Picker Wheel** (Generators) — spin-wheel · MIT · 351★ · reuse · https://github.com/CrazyTim/spin-wheel
- **Random String Generator** (Developer) — nanoid · MIT · 27,148★ · reuse · https://github.com/ai/nanoid
- **SHA1 Hash Generator** (Developer) — CryptoJS · MIT · 16,389★ · reuse · https://github.com/brix/crypto-js
- **Slideshow Maker** (Media) — ffmpeg.wasm · MIT · 18,118★ · embed-only · https://github.com/ffmpegwasm/ffmpeg.wasm
- **Timestamp to Date Converter** (Developer) — Day.js · MIT · 48,611★ · reuse · https://github.com/iamkun/dayjs
- **YAML to JSON Converter** (Developer) — js-yaml · MIT · 6,642★ · reuse · https://github.com/nodeca/js-yaml
- **Word to PDF converter** (PDF) — mammoth.js · BSD-2-Clause · 6,373★ · reuse · https://github.com/mwilliamson/mammoth.js
- **Amortization Calculator** (Finance) — finance.js · MIT · 1,270★ · reuse · https://github.com/ebradyjobory/finance.js
- **ASCII Art Text Generator** (Text) — figlet.js · MIT · 3,056★ · reuse · https://github.com/patorjk/figlet.js
- **Audio Merger** (Media) — wavesurfer.js · BSD-3-Clause · 10,521★ · reuse · https://github.com/katspaugh/wavesurfer.js
- **Base64 Encode File** (Developer) — js-base64 · BSD-3-Clause · 4,361★ · reuse · https://github.com/dankogai/js-base64
- **Chicago Citation Generator** (Text) — Citation.js · MIT · 218★ · reuse · https://github.com/citation-js/citation-js
- **Epoch Time Converter** (Developer) — Day.js · MIT · 48,611★ · reuse · https://github.com/iamkun/dayjs
- **Fake Email Generator** (Developer) — Faker · MIT · 15,593★ · reuse · https://github.com/faker-js/faker
- **HTML Beautifier** (Developer) — js-beautify · MIT · 9,019★ · reuse · https://github.com/beautifier/js-beautify
- **Interactive Periodic Table** (Education) — Periodic-Table-JSON · CC BY-SA 3.0 · 739★ · embed-only · https://github.com/Bowserinator/Periodic-Table-JSON
- **JavaScript Beautifier** (Developer) — js-beautify · MIT · 9,019★ · reuse · https://github.com/beautifier/js-beautify
- **JavaScript Playground Online** (Developer) — Monaco Editor · MIT · 47,092★ · embed-only · https://github.com/microsoft/monaco-editor
- **Litres to Gallons Converter** (Converters) — convert-units · MIT · 854★ · reuse · https://github.com/convert-units/convert-units
- **Markdown Editor Online** (Developer) — Monaco Editor · MIT · 47,092★ · embed-only · https://github.com/microsoft/monaco-editor
- **Number to Words Converter** (Text) — number-to-words · MIT · 226★ · reuse · https://github.com/marlun78/number-to-words
- **ROI Calculator** (Finance) — finance.js · MIT · 1,270★ · reuse · https://github.com/ebradyjobory/finance.js
- **Slug Generator** (Text) — slugify · MIT · 2,712★ · reuse · https://github.com/sindresorhus/slugify
- **Soundboard** (Media) — Howler.js · MIT · 25,509★ · reuse · https://github.com/goldfire/howler.js
- **Temperature Converter** (Converters) — convert-units · MIT · 854★ · reuse · https://github.com/convert-units/convert-units
- **Text Diff Checker** (Text) — jsdiff · BSD-3-Clause · 9,238★ · reuse · https://github.com/kpdecker/jsdiff
- **UUID Generator Online** (Generators) — uuid · MIT · 15,346★ · reuse · https://github.com/uuidjs/uuid
- **Video Resizer** (Media) — ffmpeg.wasm · MIT · 18,118★ · embed-only · https://github.com/ffmpegwasm/ffmpeg.wasm
- **Webcam Recorder** (Media) — RecordRTC · MIT · 6,911★ · reuse · https://github.com/muaz-khan/RecordRTC
- **Week Number Calculator** (Calculators) — luxon · MIT · 16,460★ · reuse · https://github.com/moment/luxon
- **YAML Formatter** (Developer) — Prettier · MIT · 52,857★ · reuse · https://github.com/prettier/prettier
- **PDF to JPG converter** (PDF) — PDF.js · Apache-2.0 · 54,325★ · reuse · https://github.com/mozilla/pdf.js
- **Rotate PDF** (PDF) — pdf-lib · MIT · 8,731★ · reuse · https://github.com/Hopding/pdf-lib
- **Delete PDF Pages** (PDF) — pdf-lib · MIT · 8,731★ · reuse · https://github.com/Hopding/pdf-lib
- **Add Watermark to PDF** (PDF) — pdf-lib · MIT · 8,731★ · reuse · https://github.com/Hopding/pdf-lib
- **JPG to PDF converter** (PDF) — pdf-lib · MIT · 8,731★ · reuse · https://github.com/Hopding/pdf-lib
- **Base64 Decode File** (Developer) — js-base64 · BSD-3-Clause · 4,361★ · reuse · https://github.com/dankogai/js-base64
- **Code Beautifier** (Developer) — js-beautify · MIT · 9,019★ · reuse · https://github.com/beautifier/js-beautify
- **Cron Expression Generator** (Developer) — cRonstrue · MIT · 1,655★ · reuse · https://github.com/bradymholt/cronstrue
- **Fake Phone Number Generator** (Developer) — Faker · MIT · 15,593★ · reuse · https://github.com/faker-js/faker
- **GIF Maker from Images** (Media) — gifenc · MIT · 746★ · reuse · https://github.com/mattdesl/gifenc
- **HTTP Status Codes Lookup** (Developer) — statuses · MIT · 283★ · embed-only · https://github.com/jshttp/statuses
- **JavaScript Minifier** (Developer) — Terser · BSD-2-Clause · 9,377★ · reuse · https://github.com/terser/terser
- **RGB to HSL Converter** (Developer) — Colord · MIT · 1,914★ · reuse · https://github.com/omgovich/colord
- **Stone to Pounds Converter** (Converters) — convert-units · MIT · 854★ · reuse · https://github.com/convert-units/convert-units
- **Voice Changer** (Media) — Tone.js · MIT · 15,162★ · reuse · https://github.com/Tonejs/Tone.js
- **White Noise Generator** (Media) — Tone.js · MIT · 15,162★ · reuse · https://github.com/Tonejs/Tone.js
- **Base64 Encoder** (Developer) — js-base64 · BSD-3-Clause · 4,361★ · reuse · https://github.com/dankogai/js-base64
- **Base64 Decoder** (Developer) — js-base64 · BSD-3-Clause · 4,361★ · reuse · https://github.com/dankogai/js-base64
- **Avatar Generator** (Design) — DiceBear (@dicebear/core) · MIT (core); per-style CC0/CC BY 4.0 · 10,360★ · reuse · https://github.com/dicebear/dicebear
- **Barcode Generator** (Generators) — JsBarcode · MIT · 5,905★ · reuse · https://github.com/lindell/JsBarcode
- **Bcrypt Password Checker** (Developer) — bcrypt.js · BSD-3-Clause · 3,797★ · reuse · https://github.com/dcodeIO/bcrypt.js
- **Bibliography Formatter** (Text) — Citation.js · MIT · 218★ · reuse · https://github.com/citation-js/citation-js
- **Bibliography Generator** (Education) — citation-js · MIT · 218★ · reuse · https://github.com/citation-js/citation-js
- **Cron Parser** (Developer) — cron-parser · MIT · 1,501★ · reuse · https://github.com/harrisiirak/cron-parser
- **Fake Address Generator** (Developer) — Faker · MIT · 15,593★ · reuse · https://github.com/faker-js/faker
- **Hex to RGB Converter** (Converters) — color-convert · MIT · 829★ · reuse · https://github.com/Qix-/color-convert
- **HSL to RGB Converter** (Developer) — Colord · MIT · 1,914★ · reuse · https://github.com/omgovich/colord
- **Length Converter** (Converters) — convert-units · MIT · 854★ · reuse · https://github.com/convert-units/convert-units
- **Markdown to HTML Converter** (Developer) — Marked · MIT · 37,380★ · reuse · https://github.com/markedjs/marked
- **MIME Type Lookup** (Developer) — mime-types · MIT · 1,485★ · reuse · https://github.com/jshttp/mime-types
- **Moon Phase Calculator** (Fun) — suncalc · BSD-2-Clause · 3,529★ · reuse · https://github.com/mourner/suncalc
- **Poster Maker** (Design) — html-to-image · MIT · 7,282★ · reuse · https://github.com/bubkoo/html-to-image
- **Random Paragraph Generator** (Text) — Faker · MIT · 15,593★ · reuse · https://github.com/faker-js/faker
- **Tone Generator** (Media) — Tone.js · MIT · 15,162★ · reuse · https://github.com/Tonejs/Tone.js
- **Video Rotator** (Media) — ffmpeg.wasm · MIT · 18,118★ · embed-only · https://github.com/ffmpegwasm/ffmpeg.wasm
- **Weight Converter** (Converters) — convert-units · MIT · 854★ · reuse · https://github.com/convert-units/convert-units
- **Word Frequency Counter** (Text) — natural · MIT · 10,877★ · embed-only · https://github.com/NaturalNode/natural
- **YAML Validator** (Developer) — js-yaml · MIT · 6,642★ · reuse · https://github.com/nodeca/js-yaml
- **JPG to PNG converter** (Image & Media) — Compressor.js · MIT · 5,786★ · reuse · https://github.com/fengyuanchen/compressorjs
- **PNG to JPG converter** (Image & Media) — Compressor.js · MIT · 5,786★ · reuse · https://github.com/fengyuanchen/compressorjs
- **RGB to Hex Converter** (Converters) — color-convert · MIT · 829★ · reuse · https://github.com/Qix-/color-convert
- **Inches to Centimeter Converter** (Converters) — convert-units · MIT · 854★ · reuse · https://github.com/convert-units/convert-units
- **Centimeter to Inches Converter** (Converters) — convert-units · MIT · 854★ · reuse · https://github.com/convert-units/convert-units
- **Kilogram to Pound Converter** (Converters) — convert-units · MIT · 854★ · reuse · https://github.com/convert-units/convert-units
- **Rotate PDF pages online** (PDF) — pdf-lib · MIT · 8,731★ · reuse · https://github.com/Hopding/pdf-lib
- **Password Strength Checker** (Security) — zxcvbn-ts · MIT · 1,258★ · reuse · https://github.com/zxcvbn-ts/zxcvbn
- **ASCII Art Generator** (Utility) — figlet.js · MIT · 3,056★ · reuse · https://github.com/patorjk/figlet.js
- **Business Card Maker** (Design) — html-to-image · MIT · 7,282★ · reuse · https://github.com/bubkoo/html-to-image
- **Fake Credit Card Generator** (Developer) — Faker · MIT · 15,593★ · reuse · https://github.com/faker-js/faker
- **GIF Resizer** (Media) — gifuct-js · MIT · 520★ · reuse · https://github.com/matt-way/gifuct-js
- **HTML Entities Encoder** (Developer) — he · MIT · 3,620★ · reuse · https://github.com/mathiasbynens/he
- **Instagram Post Maker** (Design) — html-to-image · MIT · 7,282★ · reuse · https://github.com/bubkoo/html-to-image
- **JSON Diff Checker** (Developer) — jsondiffpatch · MIT · 5,354★ · reuse · https://github.com/benjamine/jsondiffpatch
- **Keyword Density Checker** (Text) — natural · MIT · 10,877★ · embed-only · https://github.com/NaturalNode/natural
- **PDF to Text** (PDF) — PDF.js · Apache-2.0 · 54,325★ · reuse · https://github.com/mozilla/pdf.js
- **Random Token Generator** (Developer) — nanoid · MIT · 27,148★ · reuse · https://github.com/ai/nanoid
- **Sentence Counter** (Text) — natural · MIT · 10,877★ · embed-only · https://github.com/NaturalNode/natural
- **Video Speed Changer** (Media) — ffmpeg.wasm · MIT · 18,118★ · embed-only · https://github.com/ffmpegwasm/ffmpeg.wasm
- **Volume Converter** (Converters) — convert-units · MIT · 854★ · reuse · https://github.com/convert-units/convert-units
- **YouTube Thumbnail Maker** (Design) — html-to-image · MIT · 7,282★ · reuse · https://github.com/bubkoo/html-to-image
- **Crop image online** (Image & Media) — Cropper.js · MIT · 13,932★ · reuse · https://github.com/fengyuanchen/cropperjs
- **Delete pages from PDF** (PDF) — pdf-lib · MIT · 8,731★ · reuse · https://github.com/Hopding/pdf-lib
- **Compress JPG** (Image & Media) — browser-image-compression · MIT · 1,724★ · reuse · https://github.com/Donaldcwl/browser-image-compression
- **Area Converter** (Converters) — convert-units · MIT · 854★ · reuse · https://github.com/convert-units/convert-units
- **Audio Speed Changer** (Media) — wavesurfer.js · BSD-3-Clause · 10,521★ · reuse · https://github.com/katspaugh/wavesurfer.js
- **Byte Size Converter** (Developer) — pretty-bytes · MIT · 1,318★ · reuse · https://github.com/sindresorhus/pretty-bytes
- **Extract Phone Numbers from Text** (Text) — libphonenumber-js · MIT · 3,010★ · embed-only · https://github.com/catamphetamine/libphonenumber-js
- **Flyer Maker** (Design) — html-to-image · MIT · 7,282★ · reuse · https://github.com/bubkoo/html-to-image
- **HTML Entities Decoder** (Developer) — he · MIT · 3,620★ · reuse · https://github.com/mathiasbynens/he
- **Mean Median Mode Calculator** (Calculators) — mathjs · Apache-2.0 · 15,117★ · reuse · https://github.com/josdejong/mathjs
- **Photo Booth Online** (Media) — Fabric.js · MIT · 31,605★ · reuse · https://github.com/fabricjs/fabric.js
- **SHA512 Hash Generator** (Developer) — CryptoJS · MIT · 16,389★ · reuse · https://github.com/brix/crypto-js
- **Excel to PDF converter** (PDF) — SheetJS (xlsx) · Apache-2.0 · 36,336★ · reuse · https://github.com/sheetjs/sheetjs
- **Collage maker** (Image & Media) — Fabric.js · MIT · 31,605★ · reuse · https://github.com/fabricjs/fabric.js
- **Extract pages from PDF** (PDF) — pdf-lib · MIT · 8,731★ · reuse · https://github.com/Hopding/pdf-lib
- **Video to MP3 converter** (Image & Media) — ffmpeg.wasm · MIT · 18,118★ · embed-only · https://github.com/ffmpegwasm/ffmpeg.wasm
- **Add page numbers to PDF** (PDF) — pdf-lib · MIT · 8,731★ · reuse · https://github.com/Hopding/pdf-lib
- **Harvard Citation Generator** (Education) — citation-js · MIT · 218★ · reuse · https://github.com/citation-js/citation-js
- **HEIC to JPG converter** (Image & Media) — heic2any · MIT · 899★ · embed-only · https://github.com/alexcorvi/heic2any
- **HMAC Generator** (Developer) — CryptoJS · MIT · 16,389★ · reuse · https://github.com/brix/crypto-js
- **HTML Escape Converter** (Developer) — he · MIT · 3,620★ · reuse · https://github.com/mathiasbynens/he
- **Pitch Detector** (Media) — pitchy · 0BSD · 144★ · reuse · https://github.com/ianprime0509/pitchy
- **PNG to PDF converter** (PDF) — pdf-lib · MIT · 8,731★ · reuse · https://github.com/Hopding/pdf-lib
- **Random Sentence Generator** (Text) — Faker · MIT · 15,593★ · reuse · https://github.com/faker-js/faker
- **Speed Converter** (Converters) — convert-units · MIT · 854★ · reuse · https://github.com/convert-units/convert-units
- **TypeScript to JavaScript Transpiler** (Developer) — TypeScript · Apache-2.0 · 112,201★ · reuse · https://github.com/microsoft/TypeScript
- **Add signature to PDF** (PDF) — pdf-lib · MIT · 8,731★ · reuse · https://github.com/Hopding/pdf-lib
- **Color Palette from Image** (Design) — color-thief · MIT · 13,680★ · reuse · https://github.com/lokesh/color-thief
- **Rain Sounds Mixer** (Media) — Tone.js · MIT · 15,162★ · reuse · https://github.com/Tonejs/Tone.js
- **Random Roulette Wheel** (Utility) — spin-wheel · MIT · 351★ · reuse · https://github.com/CrazyTim/spin-wheel
- **Spectrum Analyzer** (Media) — Tone.js · MIT · 15,162★ · reuse · https://github.com/Tonejs/Tone.js
- **Compress PNG** (Image & Media) — browser-image-compression · MIT · 1,724★ · reuse · https://github.com/Donaldcwl/browser-image-compression
- **JPG to WEBP converter** (Image & Media) — Compressor.js · MIT · 5,786★ · reuse · https://github.com/fengyuanchen/compressorjs
- **PDF to PNG converter** (PDF) — PDF.js · Apache-2.0 · 54,325★ · reuse · https://github.com/mozilla/pdf.js
- **Reorder PDF pages** (PDF) — pdf-lib · MIT · 8,731★ · reuse · https://github.com/Hopding/pdf-lib
- **Video to GIF converter** (Image & Media) — gifenc · MIT · 746★ · reuse · https://github.com/mattdesl/gifenc
- **WEBP to JPG converter** (Image & Media) — Compressor.js · MIT · 5,786★ · reuse · https://github.com/fengyuanchen/compressorjs
- **Crop Image** (Image) — Cropper.js · MIT · 13,932★ · reuse · https://github.com/fengyuanchen/cropperjs
- **Add text to PDF** (PDF) — pdf-lib · MIT · 8,731★ · reuse · https://github.com/Hopding/pdf-lib
- **Query String Parser** (Developer) — query-string · MIT · 6,907★ · reuse · https://github.com/sindresorhus/query-string
- **PNG to SVG Converter** (Image) — imagetracerjs · Unlicense · 1,550★ · reuse · https://github.com/jankovicsandras/imagetracerjs
- **Extract text from PDF** (PDF) — PDF.js · Apache-2.0 · 54,325★ · reuse · https://github.com/mozilla/pdf.js
- **SVG to PNG Converter** (Image) — canvg · MIT · 3,843★ · reuse · https://github.com/canvg/canvg
- **Audio Reverser** (Media) — wavesurfer.js · BSD-3-Clause · 10,521★ · reuse · https://github.com/katspaugh/wavesurfer.js
- **Audio Visualizer** (Media) — wavesurfer.js · BSD-3-Clause · 10,521★ · reuse · https://github.com/katspaugh/wavesurfer.js
- **Decision Wheel Spinner** (Generators) — spin-wheel · MIT · 351★ · reuse · https://github.com/CrazyTim/spin-wheel
- **Hex to Base64 Converter** (Developer) — js-base64 · BSD-3-Clause · 4,361★ · reuse · https://github.com/dankogai/js-base64
- **Readability Checker** (Generators) — text-readability · MIT · 81★ · reuse · https://github.com/clearnote01/readability
- **Syllable Counter** (Education) — syllable · MIT · 248★ · reuse · https://github.com/words/syllable
- **UUID Validator** (Developer) — uuid · MIT · 15,346★ · reuse · https://github.com/uuidjs/uuid
- **Merge videos** (Image & Media) — ffmpeg.wasm · MIT · 18,118★ · embed-only · https://github.com/ffmpegwasm/ffmpeg.wasm
- **Passport photo maker** (Image & Media) — face-api.js · MIT · 17,986★ · embed-only · https://github.com/justadudewhohacks/face-api.js
- **PDF to text converter** (PDF) — PDF.js · Apache-2.0 · 54,325★ · reuse · https://github.com/mozilla/pdf.js
- **Base64 to Hex Converter** (Developer) — js-base64 · BSD-3-Clause · 4,361★ · reuse · https://github.com/dankogai/js-base64
- **Fake Credit Card Number Generator** (Generators) — @faker-js/faker · MIT · 15,593★ · reuse · https://github.com/faker-js/faker
- **Instrument Tuner** (Media) — pitchy · 0BSD · 144★ · reuse · https://github.com/ianprime0509/pitchy
- **Punycode Converter** (Developer) — punycode.js · MIT · 1,694★ · reuse · https://github.com/mathiasbynens/punycode.js
- **Random Hex Generator** (Developer) — nanoid · MIT · 27,148★ · reuse · https://github.com/ai/nanoid
- **Add image to PDF** (PDF) — pdf-lib · MIT · 8,731★ · reuse · https://github.com/Hopding/pdf-lib
- **Compress PDF to 200KB** (PDF) — pdf-lib · MIT · 8,731★ · reuse · https://github.com/Hopding/pdf-lib
- **HTML to PDF converter** (PDF) — html2pdf.js · MIT · 4,941★ · reuse · https://github.com/eKoopmans/html2pdf.js
- **MP4 to GIF converter** (Image & Media) — gifenc · MIT · 746★ · reuse · https://github.com/mattdesl/gifenc
- **PNG to WEBP converter** (Image & Media) — Compressor.js · MIT · 5,786★ · reuse · https://github.com/fengyuanchen/compressorjs
- **Rotate image** (Image & Media) — Fabric.js · MIT · 31,605★ · reuse · https://github.com/fabricjs/fabric.js
- **Trim video online** (Image & Media) — ffmpeg.wasm · MIT · 18,118★ · embed-only · https://github.com/ffmpegwasm/ffmpeg.wasm
- **Crop PDF pages** (PDF) — pdf-lib · MIT · 8,731★ · reuse · https://github.com/Hopding/pdf-lib
- **WEBP to PNG converter** (Image & Media) — Compressor.js · MIT · 5,786★ · reuse · https://github.com/fengyuanchen/compressorjs
- **Add text to image** (Image & Media) — Fabric.js · MIT · 31,605★ · reuse · https://github.com/fabricjs/fabric.js
- **Remove watermark from image** (Image & Media) — OpenCV (opencv.js) · Apache-2.0 · 92,194★ · embed-only · https://github.com/opencv/opencv
- **WAV to MP3 converter** (Image & Media) — ffmpeg.wasm · MIT · 18,118★ · embed-only · https://github.com/ffmpegwasm/ffmpeg.wasm
- **Audio Looper** (Media) — wavesurfer.js · BSD-3-Clause · 10,521★ · reuse · https://github.com/katspaugh/wavesurfer.js
- **Data Storage Converter** (Converters) — convert-units · MIT · 854★ · reuse · https://github.com/convert-units/convert-units
- **Flesch Readability Checker** (SEO) — text-readability · MIT · 81★ · reuse · https://github.com/clearnote01/readability
- **Organize PDF Pages** (PDF) — pdf-lib · MIT · 8,731★ · reuse · https://github.com/Hopding/pdf-lib
- **Pound to Kilogram Converter** (Converters) — convert-units · MIT · 854★ · reuse · https://github.com/convert-units/convert-units
- **Ounce to Gram Converter** (Converters) — convert-units · MIT · 854★ · reuse · https://github.com/convert-units/convert-units
- **Gram to Ounce Converter** (Converters) — convert-units · MIT · 854★ · reuse · https://github.com/convert-units/convert-units
- **Kilometer to Mile Converter** (Converters) — convert-units · MIT · 854★ · reuse · https://github.com/convert-units/convert-units
- **Mile to Kilometer Converter** (Converters) — convert-units · MIT · 854★ · reuse · https://github.com/convert-units/convert-units
- **Ambient Sound Mixer** (Media) — Tone.js · MIT · 15,162★ · reuse · https://github.com/Tonejs/Tone.js
- **Meter to Feet Converter** (Converters) — convert-units · MIT · 854★ · reuse · https://github.com/convert-units/convert-units
- **TOML Formatter** (Developer) — @iarna/toml · ISC · 343★ · reuse · https://github.com/iarna/iarna-toml
- **Compress PDF to 500KB** (PDF) — pdf-lib · MIT · 8,731★ · reuse · https://github.com/Hopding/pdf-lib
- **Feet to Meter Converter** (Converters) — convert-units · MIT · 854★ · reuse · https://github.com/convert-units/convert-units
- **GIF maker from video** (Image & Media) — gifenc · MIT · 746★ · reuse · https://github.com/mattdesl/gifenc
- **Meme text generator** (Image & Media) — Fabric.js · MIT · 31,605★ · reuse · https://github.com/fabricjs/fabric.js
- **Merge audio files** (Image & Media) — wavesurfer.js · BSD-3-Clause · 10,521★ · reuse · https://github.com/katspaugh/wavesurfer.js
- **Merge images** (Image & Media) — Fabric.js · MIT · 31,605★ · reuse · https://github.com/fabricjs/fabric.js
- **MP3 to WAV converter** (Image & Media) — ffmpeg.wasm · MIT · 18,118★ · embed-only · https://github.com/ffmpegwasm/ffmpeg.wasm
- **Liter to Gallon Converter** (Converters) — convert-units · MIT · 854★ · reuse · https://github.com/convert-units/convert-units
- **Combine images side by side** (Image & Media) — Fabric.js · MIT · 31,605★ · reuse · https://github.com/fabricjs/fabric.js
- **Compress PDF to 1MB** (PDF) — pdf-lib · MIT · 8,731★ · reuse · https://github.com/Hopding/pdf-lib
- **Extract images from PDF** (PDF) — PDF.js · Apache-2.0 · 54,325★ · reuse · https://github.com/mozilla/pdf.js
- **Make image background transparent** (Image & Media) — MediaPipe · Apache-2.0 · 38,337★ · embed-only · https://github.com/google-ai-edge/mediapipe
- **Htpasswd Generator** (Developer) — bcrypt.js · BSD-3-Clause · 3,797★ · reuse · https://github.com/dcodeIO/bcrypt.js
- **TOML to JSON Converter** (Developer) — @iarna/toml · ISC · 343★ · reuse · https://github.com/iarna/iarna-toml
- **Online HTML Editor** (Developer) — Monaco Editor · MIT · 47,092★ · embed-only · https://github.com/microsoft/monaco-editor
- **Markdown Editor** (Developer) — Monaco Editor · MIT · 47,092★ · embed-only · https://github.com/microsoft/monaco-editor
- **Add watermark to image** (Image & Media) — Fabric.js · MIT · 31,605★ · reuse · https://github.com/fabricjs/fabric.js
- **Color picker from image** (Image & Media) — color-thief · MIT · 13,680★ · reuse · https://github.com/lokesh/color-thief
- **Compress PDF to 100KB** (PDF) — pdf-lib · MIT · 8,731★ · reuse · https://github.com/Hopding/pdf-lib
- **QR code scanner from image** (Image & Media) — zxing-js/library · Apache-2.0 · 2,954★ · reuse · https://github.com/zxing-js/library
- **Resize video** (Image & Media) — ffmpeg.wasm · MIT · 18,118★ · embed-only · https://github.com/ffmpegwasm/ffmpeg.wasm
- **Code 128 Barcode Generator** (Generators) — JsBarcode · MIT · 5,905★ · reuse · https://github.com/lindell/JsBarcode
- **Developer Lorem Ipsum Generator** (Developer) — Faker · MIT · 15,593★ · reuse · https://github.com/faker-js/faker
- **Text QR Code Generator** (Generators) — node-qrcode · MIT · 8,197★ · reuse · https://github.com/soldair/node-qrcode
- **Color palette extractor** (Image & Media) — color-thief · MIT · 13,680★ · reuse · https://github.com/lokesh/color-thief
- **Compare two PDFs** (PDF) — PDF.js · Apache-2.0 · 54,325★ · reuse · https://github.com/mozilla/pdf.js
- **Flip image** (Image & Media) — Fabric.js · MIT · 31,605★ · reuse · https://github.com/fabricjs/fabric.js
- **HEIC to PNG converter** (Image & Media) — heic2any · MIT · 899★ · embed-only · https://github.com/alexcorvi/heic2any
- **Make PDF searchable** (PDF) — Tesseract.js · Apache-2.0 · 38,920★ · reuse · https://github.com/naptha/tesseract.js
- **PDF to HTML converter** (PDF) — PDF.js · Apache-2.0 · 54,325★ · reuse · https://github.com/mozilla/pdf.js
- **Remove EXIF data from photo** (Image & Media) — piexifjs · MIT · 617★ · reuse · https://github.com/hMatoba/piexifjs
- **Rotate video** (Image & Media) — ffmpeg.wasm · MIT · 18,118★ · embed-only · https://github.com/ffmpegwasm/ffmpeg.wasm
- **Split PDF by page range** (PDF) — pdf-lib · MIT · 8,731★ · reuse · https://github.com/Hopding/pdf-lib
- **SVG to PDF converter** (PDF) — jsPDF · MIT · 31,315★ · reuse · https://github.com/parallax/jsPDF
- **WEBM to MP4 converter** (Image & Media) — ffmpeg.wasm · MIT · 18,118★ · embed-only · https://github.com/ffmpegwasm/ffmpeg.wasm
- **URL Slug Generator** (SEO) — slugify · MIT · 1,739★ · reuse · https://github.com/simov/slugify
- **Mnemonic Generator** (Generators) — bip39 · ISC · 1,186★ · reuse · https://github.com/bitcoinjs/bip39
- **Remove blank pages from PDF** (PDF) — pdf-lib · MIT · 8,731★ · reuse · https://github.com/Hopding/pdf-lib
- **Change image background color** (Image & Media) — MediaPipe · Apache-2.0 · 38,337★ · embed-only · https://github.com/google-ai-edge/mediapipe
- **Compress WEBP** (Image & Media) — browser-image-compression · MIT · 1,724★ · reuse · https://github.com/Donaldcwl/browser-image-compression
- **Fill PDF form** (PDF) — PDF.js · Apache-2.0 · 54,325★ · embed-only · https://github.com/mozilla/pdf.js
- **FLAC to MP3 converter** (Image & Media) — ffmpeg.wasm · MIT · 18,118★ · embed-only · https://github.com/ffmpegwasm/ffmpeg.wasm
- **GIF compressor** (Image & Media) — gifuct-js · MIT · 520★ · reuse · https://github.com/matt-way/gifuct-js
- **MOV to MP4 converter** (Image & Media) — ffmpeg.wasm · MIT · 18,118★ · embed-only · https://github.com/ffmpegwasm/ffmpeg.wasm
- **Resize PDF pages** (PDF) — pdf-lib · MIT · 8,731★ · reuse · https://github.com/Hopding/pdf-lib
- **Split PDF into single pages** (PDF) — pdf-lib · MIT · 8,731★ · reuse · https://github.com/Hopding/pdf-lib
- **SVG to JPG converter** (Image & Media) — canvg · MIT · 3,843★ · reuse · https://github.com/canvg/canvg
- **TXT to PDF converter** (PDF) — jsPDF · MIT · 31,315★ · reuse · https://github.com/parallax/jsPDF
- **View EXIF data of photo** (Image & Media) — exif-js · MIT · 4,973★ · reuse · https://github.com/exif-js/exif-js
- **Text Encryption Tool** (Security) — crypto-js · MIT · 16,389★ · reuse · https://github.com/brix/crypto-js
- **VCard QR Code Generator** (Generators) — node-qrcode · MIT · 8,197★ · reuse · https://github.com/soldair/node-qrcode
- **Annotate PDF** (PDF) — PDF.js · Apache-2.0 · 54,325★ · embed-only · https://github.com/mozilla/pdf.js
- **Convert PDF to A4 size** (PDF) — pdf-lib · MIT · 8,731★ · reuse · https://github.com/Hopding/pdf-lib
- **Grayscale image converter** (Image & Media) — Fabric.js · MIT · 31,605★ · reuse · https://github.com/fabricjs/fabric.js
- **JPG to AVIF converter** (Image & Media) — Squoosh · Apache-2.0 · 26,337★ · embed-only · https://github.com/GoogleChromeLabs/squoosh
- **M4A to MP3 converter** (Image & Media) — ffmpeg.wasm · MIT · 18,118★ · embed-only · https://github.com/ffmpegwasm/ffmpeg.wasm
- **MKV to MP4 converter** (Image & Media) — ffmpeg.wasm · MIT · 18,118★ · embed-only · https://github.com/ffmpegwasm/ffmpeg.wasm
- **Add border to image** (Image & Media) — Fabric.js · MIT · 31,605★ · reuse · https://github.com/fabricjs/fabric.js
- **AVIF to JPG converter** (Image & Media) — Squoosh · Apache-2.0 · 26,337★ · embed-only · https://github.com/GoogleChromeLabs/squoosh
- **Barcode reader from image** (Image & Media) — zxing-js/library · Apache-2.0 · 2,954★ · reuse · https://github.com/zxing-js/library
- **Draw on PDF** (PDF) — PDF.js · Apache-2.0 · 54,325★ · embed-only · https://github.com/mozilla/pdf.js
- **Grid collage maker** (Image & Media) — Fabric.js · MIT · 31,605★ · reuse · https://github.com/fabricjs/fabric.js
- **Increase MP3 volume** (Image & Media) — wavesurfer.js · BSD-3-Clause · 10,521★ · reuse · https://github.com/katspaugh/wavesurfer.js
- **MP4 to WEBM converter** (Image & Media) — ffmpeg.wasm · MIT · 18,118★ · embed-only · https://github.com/ffmpegwasm/ffmpeg.wasm
- **OGG to MP3 converter** (Image & Media) — ffmpeg.wasm · MIT · 18,118★ · embed-only · https://github.com/ffmpegwasm/ffmpeg.wasm
- **Passport photo background changer** (Image & Media) — MediaPipe · Apache-2.0 · 38,337★ · embed-only · https://github.com/google-ai-edge/mediapipe
- **PDF metadata viewer** (PDF) — pdf-lib · MIT · 8,731★ · reuse · https://github.com/Hopding/pdf-lib
- **PDF page size changer** (PDF) — pdf-lib · MIT · 8,731★ · reuse · https://github.com/Hopding/pdf-lib
- **Redact PDF content** (PDF) — pdf-lib · MIT · 8,731★ · reuse · https://github.com/Hopding/pdf-lib
- **TIFF to JPG converter** (Image & Media) — UTIF.js · MIT · 506★ · reuse · https://github.com/photopea/UTIF.js
- **TIFF to PDF converter** (PDF) — pdf-lib · MIT · 8,731★ · reuse · https://github.com/Hopding/pdf-lib
- **AES Encrypt and Decrypt Tool** (Security) — crypto-js · MIT · 16,389★ · reuse · https://github.com/brix/crypto-js
- **EAN Barcode Generator** (Generators) — JsBarcode · MIT · 5,905★ · reuse · https://github.com/lindell/JsBarcode
- **Password Hash Generator** (Security) — bcrypt.js · BSD-3-Clause · 3,797★ · reuse · https://github.com/dcodeIO/bcrypt.js
- **Random Data Generator** (Generators) — @faker-js/faker · MIT · 15,593★ · reuse · https://github.com/faker-js/faker
- **Return on Investment Calculator** (Finance) — finance.js · MIT · 1,270★ · reuse · https://github.com/ebradyjobory/finance.js
- **Convert PDF to grayscale** (PDF) — pdf-lib · MIT · 8,731★ · reuse · https://github.com/Hopding/pdf-lib
- **PDF booklet maker** (PDF) — pdf-lib · MIT · 8,731★ · reuse · https://github.com/Hopding/pdf-lib
- **File Encryption Tool** (Security) — crypto-js · MIT · 16,389★ · reuse · https://github.com/brix/crypto-js
- **MD5 Hash Checker** (Security) — crypto-js · MIT · 16,389★ · reuse · https://github.com/brix/crypto-js
- **UPC Barcode Generator** (Generators) — JsBarcode · MIT · 5,905★ · reuse · https://github.com/lindell/JsBarcode
- **Circle crop image** (Image & Media) — Fabric.js · MIT · 31,605★ · reuse · https://github.com/fabricjs/fabric.js
- **Extract video thumbnail** (Image & Media) — ffmpeg.wasm · MIT · 18,118★ · embed-only · https://github.com/ffmpegwasm/ffmpeg.wasm
- **GIF to JPG converter** (Image & Media) — gifuct-js · MIT · 520★ · reuse · https://github.com/matt-way/gifuct-js
- **Image sharpener** (Image & Media) — Fabric.js · MIT · 31,605★ · reuse · https://github.com/fabricjs/fabric.js
- **MP3 to OGG converter** (Image & Media) — ffmpeg.wasm · MIT · 18,118★ · embed-only · https://github.com/ffmpegwasm/ffmpeg.wasm
- **PDF metadata editor** (PDF) — pdf-lib · MIT · 8,731★ · reuse · https://github.com/Hopding/pdf-lib
- **PDF to TIFF converter** (PDF) — PDF.js · Apache-2.0 · 54,325★ · reuse · https://github.com/mozilla/pdf.js
- **Citation Generator** (Education) — citation-js · MIT · 218★ · reuse · https://github.com/citation-js/citation-js
- **Derivative Calculator** (Calculators) — nerdamer · Apache-2.0 · 568★ · reuse · https://github.com/jiggzson/nerdamer
- **Integral Calculator** (Calculators) — nerdamer · Apache-2.0 · 568★ · reuse · https://github.com/jiggzson/nerdamer
- **Matrix Calculator** (Calculators) — mathjs · Apache-2.0 · 15,117★ · reuse · https://github.com/josdejong/mathjs
- **Add links to PDF** (PDF) — pdf-lib · MIT · 8,731★ · reuse · https://github.com/Hopding/pdf-lib
- **GIF to PNG converter** (Image & Media) — gifuct-js · MIT · 520★ · reuse · https://github.com/matt-way/gifuct-js
- **Standard Deviation Calculator** (Calculators) — mathjs · Apache-2.0 · 15,117★ · reuse · https://github.com/josdejong/mathjs
- **Bcrypt Hash Verifier** (Security) — bcrypt.js · BSD-3-Clause · 3,797★ · reuse · https://github.com/dcodeIO/bcrypt.js
- **SHA256 Hash Checker** (Security) — crypto-js · MIT · 16,389★ · reuse · https://github.com/brix/crypto-js
- **Probability Calculator** (Calculators) — mathjs · Apache-2.0 · 15,117★ · reuse · https://github.com/josdejong/mathjs
- **Add header and footer to PDF** (PDF) — pdf-lib · MIT · 8,731★ · reuse · https://github.com/Hopding/pdf-lib
- **BMP to JPG converter** (Image & Media) — Compressor.js · MIT · 5,786★ · reuse · https://github.com/fengyuanchen/compressorjs
- **Create fillable PDF form** (PDF) — pdf-lib · MIT · 8,731★ · reuse · https://github.com/Hopding/pdf-lib
- **Markdown to PDF converter** (PDF) — marked · MIT · 37,380★ · reuse · https://github.com/markedjs/marked
- **Resize image to 1920x1080** (Image & Media) — pica · MIT · 4,165★ · reuse · https://github.com/nodeca/pica
- **Trim PDF pages** (PDF) — pdf-lib · MIT · 8,731★ · reuse · https://github.com/Hopding/pdf-lib
- **Random User Agent Generator** (Generators) — @faker-js/faker · MIT · 15,593★ · reuse · https://github.com/faker-js/faker
- **TOTP Secret Generator** (Security) — otpauth · MIT · 1,499★ · reuse · https://github.com/hectorm/otpauth
- **Batch compress PDF files** (PDF) — pdf-lib · MIT · 8,731★ · reuse · https://github.com/Hopding/pdf-lib
- **Combine PDF pages on one sheet** (PDF) — pdf-lib · MIT · 8,731★ · reuse · https://github.com/Hopding/pdf-lib
- **Convert PDF to Letter size** (PDF) — pdf-lib · MIT · 8,731★ · reuse · https://github.com/Hopding/pdf-lib
- **Crop profile picture** (Image & Media) — Cropper.js · MIT · 13,932★ · reuse · https://github.com/fengyuanchen/cropperjs
- **Flatten PDF form** (PDF) — pdf-lib · MIT · 8,731★ · reuse · https://github.com/Hopding/pdf-lib
- **JPG to TIFF converter** (Image & Media) — UTIF.js · MIT · 506★ · reuse · https://github.com/photopea/UTIF.js
- **PDF to WebP converter** (PDF) — PDF.js · Apache-2.0 · 54,325★ · reuse · https://github.com/mozilla/pdf.js
- **PNG to GIF converter** (Image & Media) — gifenc · MIT · 746★ · reuse · https://github.com/mattdesl/gifenc
- **GIF Maker** (Media) — gifenc · MIT · 746★ · reuse · https://github.com/mattdesl/gifenc
- **Online Screen Recorder** (Media) — RecordRTC · MIT · 6,911★ · reuse · https://github.com/muaz-khan/RecordRTC
- **Online Voice Recorder** (Media) — RecordRTC · MIT · 6,911★ · reuse · https://github.com/muaz-khan/RecordRTC
- **Add stamp to PDF** (PDF) — pdf-lib · MIT · 8,731★ · reuse · https://github.com/Hopding/pdf-lib
- **Batch merge PDF files** (PDF) — pdf-lib · MIT · 8,731★ · reuse · https://github.com/Hopding/pdf-lib
- **CSV to PDF converter** (PDF) — pdfmake · MIT · 12,380★ · reuse · https://github.com/bpampuch/pdfmake
- **JPG to GIF converter** (Image & Media) — gifenc · MIT · 746★ · reuse · https://github.com/mattdesl/gifenc
- **Remove GPS location from photo** (Image & Media) — piexifjs · MIT · 617★ · reuse · https://github.com/hMatoba/piexifjs
- **Split image into grid tiles** (Image & Media) — Fabric.js · MIT · 31,605★ · reuse · https://github.com/fabricjs/fabric.js

## Distinct GitHub projects used ($107 projects)

| Project | License | Stars | Tools covered |
|---|---|---:|---:|
| [pdf-lib](https://github.com/Hopding/pdf-lib) | MIT | 8,731 | 46 |
| [convert-units](https://github.com/convert-units/convert-units) | MIT | 854 | 33 |
| [ffmpeg.wasm](https://github.com/ffmpegwasm/ffmpeg.wasm) | MIT | 18,118 | 23 |
| [fabric.js](https://github.com/fabricjs/fabric.js) | MIT | 31,605 | 16 |
| [PDF.js](https://github.com/mozilla/pdf.js) | Apache-2.0 | 54,325 | 14 |
| [Faker](https://github.com/faker-js/faker) | MIT | 15,593 | 9 |
| [Tone.js](https://github.com/Tonejs/Tone.js) | MIT | 15,162 | 9 |
| [wavesurfer.js](https://github.com/katspaugh/wavesurfer.js) | BSD-3-Clause | 10,521 | 9 |
| [Compressor.js](https://github.com/fengyuanchen/compressorjs) | MIT | 5,786 | 9 |
| [finance.js](https://github.com/ebradyjobory/finance.js) | MIT | 1,270 | 9 |
| [js-base64](https://github.com/dankogai/js-base64) | BSD-3-Clause | 4,361 | 8 |
| [gifenc](https://github.com/mattdesl/gifenc) | MIT | 746 | 8 |
| [Citation.js](https://github.com/citation-js/citation-js) | MIT | 218 | 7 |
| [mathjs](https://github.com/josdejong/mathjs) | Apache-2.0 | 15,117 | 6 |
| [qpdf](https://github.com/qpdf/qpdf) | Apache-2.0 | 5,707 | 6 |
| [Prettier](https://github.com/prettier/prettier) | MIT | 52,857 | 5 |
| [CryptoJS](https://github.com/brix/crypto-js) | MIT | 16,389 | 5 |
| [crypto-js](https://github.com/brix/crypto-js) | MIT | 16,389 | 5 |
| [html-to-image](https://github.com/bubkoo/html-to-image) | MIT | 7,282 | 5 |
| [RecordRTC](https://github.com/muaz-khan/RecordRTC) | MIT | 6,911 | 5 |
| [JsBarcode](https://github.com/lindell/JsBarcode) | MIT | 5,905 | 5 |
| [bcrypt.js](https://github.com/dcodeIO/bcrypt.js) | BSD-3-Clause | 3,797 | 5 |
| [change-case](https://github.com/blakeembrey/change-case) | MIT | 2,408 | 5 |
| [Monaco Editor](https://github.com/microsoft/monaco-editor) | MIT | 47,092 | 4 |
| [nanoid](https://github.com/ai/nanoid) | MIT | 27,148 | 4 |
| [Calibre](https://github.com/kovidgoyal/calibre) | GPL-3.0 | 26,871 | 4 |
| [natural](https://github.com/NaturalNode/natural) | MIT | 10,877 | 4 |
| [Colord](https://github.com/omgovich/colord) | MIT | 1,914 | 4 |
| [browser-image-compression](https://github.com/Donaldcwl/browser-image-compression) | MIT | 1,724 | 4 |
| [gifuct-js](https://github.com/matt-way/gifuct-js) | MIT | 520 | 4 |
| [spin-wheel](https://github.com/CrazyTim/spin-wheel) | MIT | 351 | 4 |
| [Day.js](https://github.com/iamkun/dayjs) | MIT | 48,611 | 3 |
| [MediaPipe](https://github.com/google-ai-edge/mediapipe) | Apache-2.0 | 38,337 | 3 |
| [@faker-js/faker](https://github.com/faker-js/faker) | MIT | 15,593 | 3 |
| [uuid](https://github.com/uuidjs/uuid) | MIT | 15,346 | 3 |
| [Cropper.js](https://github.com/fengyuanchen/cropperjs) | MIT | 13,932 | 3 |
| [color-thief](https://github.com/lokesh/color-thief) | MIT | 13,680 | 3 |
| [pdfplumber](https://github.com/jsvine/pdfplumber) | MIT | 10,997 | 3 |
| [ua-parser-js](https://github.com/faisalman/ua-parser-js) | AGPL-3.0 | 10,221 | 3 |
| [js-beautify](https://github.com/beautifier/js-beautify) | MIT | 9,019 | 3 |
| [node-qrcode](https://github.com/soldair/node-qrcode) | MIT | 8,197 | 3 |
| [js-yaml](https://github.com/nodeca/js-yaml) | MIT | 6,642 | 3 |
| [LibreOffice core](https://github.com/LibreOffice/core) | GPL-3.0 | 4,845 | 3 |
| [he](https://github.com/mathiasbynens/he) | MIT | 3,620 | 3 |
| [fast-xml-parser](https://github.com/NaturalIntelligence/fast-xml-parser) | MIT | 3,154 | 3 |
| [nerdamer](https://github.com/jiggzson/nerdamer) | Apache-2.0 | 568 | 3 |
| [pitchy](https://github.com/ianprime0509/pitchy) | 0BSD | 144 | 3 |
| [Tesseract.js](https://github.com/naptha/tesseract.js) | Apache-2.0 | 38,920 | 2 |
| [Marked](https://github.com/markedjs/marked) | MIT | 37,380 | 2 |
| [jsPDF](https://github.com/parallax/jsPDF) | MIT | 31,315 | 2 |
| [Squoosh](https://github.com/GoogleChromeLabs/squoosh) | Apache-2.0 | 26,337 | 2 |
| [luxon](https://github.com/moment/luxon) | MIT | 16,460 | 2 |
| [PapaParse](https://github.com/mholt/PapaParse) | MIT | 13,622 | 2 |
| [english-words](https://github.com/dwyl/english-words) | Unlicense | 12,372 | 2 |
| [mammoth.js](https://github.com/mwilliamson/mammoth.js) | BSD-2-Clause | 6,373 | 2 |
| [pica](https://github.com/nodeca/pica) | MIT | 4,165 | 2 |
| [canvg](https://github.com/canvg/canvg) | MIT | 3,843 | 2 |
| [figlet.js](https://github.com/patorjk/figlet.js) | MIT | 3,056 | 2 |
| [zxing-js/library](https://github.com/zxing-js/library) | Apache-2.0 | 2,954 | 2 |
| [heic2any](https://github.com/alexcorvi/heic2any) | MIT | 899 | 2 |
| [color-convert](https://github.com/Qix-/color-convert) | MIT | 829 | 2 |
| [piexifjs](https://github.com/hMatoba/piexifjs) | MIT | 617 | 2 |
| [UTIF.js](https://github.com/photopea/UTIF.js) | MIT | 506 | 2 |
| [@iarna/toml](https://github.com/iarna/iarna-toml) | ISC | 343 | 2 |
| [text-readability](https://github.com/clearnote01/readability) | MIT | 81 | 2 |
| [TypeScript](https://github.com/microsoft/TypeScript) | Apache-2.0 | 112,201 | 1 |
| [OpenCV (opencv.js)](https://github.com/opencv/opencv) | Apache-2.0 | 92,194 | 1 |
| [SheetJS (xlsx)](https://github.com/sheetjs/sheetjs) | Apache-2.0 | 36,336 | 1 |
| [Howler.js](https://github.com/goldfire/howler.js) | MIT | 25,509 | 1 |
| [face-api.js](https://github.com/justadudewhohacks/face-api.js) | MIT | 17,986 | 1 |
| [pdfmake](https://github.com/bpampuch/pdfmake) | MIT | 12,380 | 1 |
| [Turndown](https://github.com/mixmark-io/turndown) | MIT | 11,558 | 1 |
| [DiceBear (@dicebear/core)](https://github.com/dicebear/dicebear) | MIT (core); per-style CC0/CC BY 4.0 | 10,360 | 1 |
| [Terser](https://github.com/terser/terser) | BSD-2-Clause | 9,377 | 1 |
| [jsdiff](https://github.com/kpdecker/jsdiff) | BSD-3-Clause | 9,238 | 1 |
| [query-string](https://github.com/sindresorhus/query-string) | MIT | 6,907 | 1 |
| [QR Code generator (Nayuki)](https://github.com/nayuki/QR-Code-generator) | MIT | 6,878 | 1 |
| [jsondiffpatch](https://github.com/benjamine/jsondiffpatch) | MIT | 5,354 | 1 |
| [exif-js](https://github.com/exif-js/exif-js) | MIT | 4,973 | 1 |
| [html2pdf.js](https://github.com/eKoopmans/html2pdf.js) | MIT | 4,941 | 1 |
| [clean-css](https://github.com/clean-css/clean-css) | MIT | 4,194 | 1 |
| [suncalc](https://github.com/mourner/suncalc) | BSD-2-Clause | 3,529 | 1 |
| [jwt-decode](https://github.com/auth0/jwt-decode) | MIT | 3,400 | 1 |
| [libphonenumber-js](https://github.com/catamphetamine/libphonenumber-js) | MIT | 3,010 | 1 |
| [sql-formatter](https://github.com/sql-formatter-org/sql-formatter) | MIT | 2,905 | 1 |
| [slugify](https://github.com/sindresorhus/slugify) | MIT | 2,712 | 1 |
| [emoji-picker-element](https://github.com/nolanlawson/emoji-picker-element) | Apache-2.0 | 1,764 | 1 |
| [slugify](https://github.com/simov/slugify) | MIT | 1,739 | 1 |
| [punycode.js](https://github.com/mathiasbynens/punycode.js) | MIT | 1,694 | 1 |
| [cRonstrue](https://github.com/bradymholt/cronstrue) | MIT | 1,655 | 1 |
| [imagetracerjs](https://github.com/jankovicsandras/imagetracerjs) | Unlicense | 1,550 | 1 |
| [cron-parser](https://github.com/harrisiirak/cron-parser) | MIT | 1,501 | 1 |
| [otpauth](https://github.com/hectorm/otpauth) | MIT | 1,499 | 1 |
| [mime-types](https://github.com/jshttp/mime-types) | MIT | 1,485 | 1 |
| [emoji-picker-react](https://github.com/ealush/emoji-picker-react) | MIT | 1,482 | 1 |
| [pretty-bytes](https://github.com/sindresorhus/pretty-bytes) | MIT | 1,318 | 1 |
| [zxcvbn-ts](https://github.com/zxcvbn-ts/zxcvbn) | MIT | 1,258 | 1 |
| [bip39](https://github.com/bitcoinjs/bip39) | ISC | 1,186 | 1 |
| [Periodic-Table-JSON](https://github.com/Bowserinator/Periodic-Table-JSON) | CC BY-SA 3.0 | 739 | 1 |
| [Fraction.js](https://github.com/rawify/Fraction.js) | MIT | 696 | 1 |
| [react-json-view](https://github.com/uiwjs/react-json-view) | MIT | 425 | 1 |
| [nspell](https://github.com/wooorm/nspell) | MIT | 300 | 1 |
| [statuses](https://github.com/jshttp/statuses) | MIT | 283 | 1 |
| [@prettier/plugin-xml](https://github.com/prettier/plugin-xml) | MIT | 277 | 1 |
| [syllable](https://github.com/words/syllable) | MIT | 248 | 1 |
| [number-to-words](https://github.com/marlun78/number-to-words) | MIT | 226 | 1 |
| [keyword-extractor](https://github.com/michaeldelorenzo/keyword-extractor) | MIT | 203 | 1 |

## Build-trivial tools

These need no third-party code license because the implementation is a standard formula, template, wordlist, browser API, or small algorithm written locally.

- Percentage Calculator (Calculators)
- Age Calculator (Calculators)
- BMI Calculator (Health)
- Calorie Calculator (Health)
- Percentage Increase Calculator (Calculators)
- Period Calculator (Health)
- SIP Calculator (Finance)
- Invoice Generator (Finance)
- Typing Speed Test (Utility)
- FD Calculator (Finance)
- GST Calculator (Finance)
- Income Tax Calculator (Finance)
- Ovulation Calculator (Health)
- Simple Interest Calculator (Finance)
- Tip Calculator (Finance)
- Days Between Dates Calculator (Calculators)
- Meme Generator (Generators)
- PPF Calculator (Finance)
- TDEE Calculator (Health)
- BMR Calculator (Health)
- Business Name Generator (Generators)
- Countdown Timer (Utility)
- Daily Horoscope (Utility)
- Discount Calculator (Finance)
- Fancy Text Generator (Utility)
- GPA Calculator (Calculators)
- Percentage Change Calculator (Calculators)
- Pomodoro Timer (Utility)
- Pregnancy Due Date Calculator (Health)
- Resume Builder (Design)
- Area Calculator (Calculators)
- Calories Burned Calculator (Health)
- Date Difference Calculator (Calculators)
- Password Generator (Generators)
- Percentage Difference Calculator (Calculators)
- Reaction Time Test (Utility)
- Salary Calculator (Finance)
- Time Converter (Converters)
- Volume Calculator (Calculators)
- World Clock (Utility)
- Alarm Clock Online (Utility)
- Average Calculator (Calculators)
- CGPA to Percentage Converter (Education)
- Conception Calculator (Health)
- Ideal Weight Calculator (Health)
- Percentage Decrease Calculator (Calculators)
- Perimeter Calculator (Calculators)
- Quadratic Formula Calculator (Calculators)
- Quiz Maker (Education)
- Retirement Calculator (Finance)
- Sales Tax Calculator (Finance)
- Savings Calculator (Finance)
- Sleep Calculator (Health)
- Typing Practice (Utility)
- Love Calculator (Generators)
- Percentage to CGPA Converter (Education)
- Random Number Generator (Generators)
- Baby Name Generator (Generators)
- Christmas Countdown (Utility)
- Hashtag Generator (Generators)
- Keyboard Tester (Utility)
- Magic 8 Ball (Fun)
- Numerology Calculator (Utility)
- Stopwatch Online (Utility)
- Would You Rather Generator (Fun)
- Date Calculator (Calculators)
- WhatsApp Link Generator (Generators)
- Body Fat Percentage Calculator (Health)
- CGPA Calculator (Education)
- Color Picker Online (Design)
- Compass Online (Utility)
- Dice Roller Online (Generators)
- Fraction to Decimal Calculator (Calculators)
- Grade Calculator (Calculators)
- Hourly Wage to Yearly Salary Calculator (Finance)
- LCM Calculator (Calculators)
- Logo Maker Online (Design)
- Macros Calculator (Health)
- Microphone Tester (Utility)
- Pregnancy Week Calculator (Health)
- Profit Margin Calculator (Finance)
- Random Name Picker (Education)
- Receipt Generator (Finance)
- Running Pace Calculator (Health)
- Slope Calculator (Calculators)
- Truth or Dare Generator (Fun)
- Weight Loss Calculator (Health)
- BAC Calculator (Health)
- Chinese Zodiac Calculator (Fun)
- Circle Area Calculator (Calculators)
- Coin Flip Online (Generators)
- Color Blindness Test (Utility)
- Debt Payoff Calculator (Finance)
- Decimal to Fraction Calculator (Calculators)
- Electricity Bill Calculator (Finance)
- Favicon Generator (Design)
- Flashcard Maker (Education)
- How Many Weeks Pregnant Calculator (Health)
- Marks Percentage Calculator (Education)
- Morse Code Translator (Utility)
- Nickname Generator (Generators)
- Poem Generator (Generators)
- Rock Paper Scissors Game (Fun)
- Tarot Reader (Utility)
- Color Picker (Design)
- Angel Number Meaning (Utility)
- Attendance Calculator (Education)
- Cover Letter Builder (Design)
- Cover Letter Generator (Generators)
- Gratuity Calculator (Finance)
- GST Invoice Generator (Finance)
- Interest Rate Calculator (Finance)
- Logarithm Calculator (Calculators)
- Never Have I Ever Generator (Fun)
- New Year Countdown (Utility)
- Protein Intake Calculator (Health)
- Random Quote Generator (Generators)
- Roman Numeral Converter (Utility)
- SGPA Calculator (Education)
- Signature Generator (Generators)
- Speed Calculator (Education)
- Triangle Area Calculator (Calculators)
- Water Intake Calculator (Health)
- Webcam Tester (Utility)
- Writing Prompt Generator (Generators)
- Binary Translator (Utility)
- Calorie Deficit Calculator (Health)
- Factorial Calculator (Calculators)
- Final Grade Calculator (Calculators)
- Gestational Age Calculator (Health)
- Handwriting Converter (Utility)
- Lucky Number Generator (Utility)
- Markup Calculator (Finance)
- Maximum Heart Rate Calculator (Health)
- Molarity Calculator (Education)
- Pet Name Generator (Generators)
- Pickup Line Generator (Fun)
- Pomodoro Study Timer (Education)
- Qibla Finder (Utility)
- Random Question Generator (Fun)
- Rent Calculator (Finance)
- Speaker Test (Utility)
- Split Bill Calculator (Utility)
- Trigonometry Calculator (Calculators)
- Username Generator (Generators)
- Zodiac Compatibility Checker (Fun)
- Acceleration Calculator (Education)
- Attendance Percentage Calculator (Education)
- Braille Translator (Utility)
- Break Even Calculator (Finance)
- Bubble Level Online (Utility)
- Circumference Calculator (Calculators)
- Color Palette Generator (Design)
- Eid Countdown (Utility)
- Exponent Calculator (Calculators)
- Fortune Teller (Fun)
- GCD Calculator (Calculators)
- Gift Idea Generator (Fun)
- Invisible Character Copier (Utility)
- Joke Generator (Generators)
- Letter Grade Converter (Education)
- Memory Card Game (Fun)
- Mouse Tester (Utility)
- Ramadan Countdown (Utility)
- Resume Summary Generator (Generators)
- Running Calories Burned Calculator (Health)
- Screen Ruler (Utility)
- Slogan Generator (Generators)
- Slot Machine Simulator (Utility)
- Study Timer (Education)
- This or That Questions (Fun)
- Vision Test Chart (Utility)
- VO2 Max Calculator (Health)
- Waist to Hip Ratio Calculator (Health)
- Fixed Deposit Calculator (Finance)
- Strong Password Generator (Generators)
- 1RM Calculator (Health)
- Binary Calculator (Calculators)
- Birthday Countdown (Utility)
- Birthstone Finder (Fun)
- Blood Pressure Calculator (Health)
- Chess Clock (Utility)
- Daily Affirmation Generator (Fun)
- Days Counter (Utility)
- Emoji Maker (Design)
- Excuse Generator (Fun)
- Fantasy Character Name Generator (Generators)
- Force Calculator (Education)
- Gamepad Tester (Utility)
- Heart Rate Zones Calculator (Health)
- Icebreaker Questions Generator (Fun)
- Lean Body Mass Calculator (Health)
- Motivational Quote Generator (Generators)
- Multiplication Table Generator (Education)
- Number Memory Test (Fun)
- Ohm's Law Calculator (Education)
- Petrol Cost Calculator (Finance)
- Pregnancy Weight Gain Calculator (Health)
- Prime Factorization Calculator (Calculators)
- Protractor Online (Utility)
- Random Movie Picker (Fun)
- Random Trivia Quiz (Fun)
- Steps to Calories Calculator (Health)
- Velocity Calculator (Education)
- Walking Calories Burned Calculator (Health)
- YouTube Banner Maker (Design)
- Zodiac Dates Lookup (Utility)
- Square Footage Calculator (Calculators)
- Triangle Calculator (Calculators)
- Time Calculator (Calculators)
- Acronym Generator (Generators)
- Addition Worksheet Generator (Education)
- Body Surface Area Calculator (Health)
- Color Contrast Checker (Design)
- Cycling Calories Burned Calculator (Health)
- Day You Were Born (Fun)
- Email Signature Generator (Generators)
- Flag Quiz Game (Fun)
- Headline Generator (Generators)
- ID Card Maker (Utility)
- Idle Clicker Game (Fun)
- Instagram Bio Generator (Generators)
- Sample Size Calculator (Utility)
- Screen Tester (Utility)
- Sticker Maker (Design)
- UTM Link Builder (SEO)
- Weighted GPA Calculator (Education)
- Social Media Caption Generator (Generators)
- Book Title Generator (Generators)
- Caesar Cipher Tool (Utility)
- Capital City Quiz (Fun)
- Dilution Calculator (Education)
- Fortune Cookie Generator (Fun)
- Healthy Weight Calculator (Health)
- Interval Timer (Utility)
- Multiplication Worksheet Generator (Education)
- Personality Quiz Maker (Fun)
- REM Sleep Calculator (Health)
- Subtraction Worksheet Generator (Education)
- Swimming Calories Burned Calculator (Health)
- Symbol Keyboard (Utility)
- Two Truths and a Lie Generator (Fun)
- Unit Price Calculator (Utility)
- Bench Press Max Calculator (Health)
- Compliment Generator (Fun)
- Division Worksheet Generator (Education)
- Portfolio Website Generator (Design)
- Riddle Generator (Generators)
- Social Media Hashtag Generator (SEO)
- Tagline Generator (Generators)
- Visual Memory Test (Fun)
- Wallpaper Generator (Design)
- Zero Width Character Copier (Utility)
- Binary to Text Converter (Converters)
- Text to Binary Converter (Converters)
- Decimal to Binary Converter (Converters)
- Binary to Decimal Converter (Converters)
- Award Certificate Maker (Utility)
- Carbohydrate Intake Calculator (Health)
- Class Timetable Generator (Education)
- Color Guessing Game (Fun)
- Cycling Power Calculator (Health)
- Email Subject Line Generator (Generators)
- Gradient Background Generator (Design)
- Haiku Generator (Generators)
- Hexadecimal Calculator (Calculators)
- Hydration Calculator (Health)
- Kaomoji Picker (Utility)
- Left Right Ear Test (Utility)
- Live Age Ticker (Utility)
- Lucky Color of the Day (Fun)
- Meta Tag Generator (SEO)
- NATO Phonetic Alphabet Converter (Utility)
- Prime Number Checker (Calculators)
- Raffle Ticket Generator (Utility)
- Random Activity Generator (Fun)
- Random Book Picker (Fun)
- Random Color Generator (Generators)
- Sci Fi Character Name Generator (Generators)
- Story Title Generator (Generators)
- Telegram Link Generator (Generators)
- YouTube Title Generator (SEO)
- Character Backstory Generator (Generators)
- Emoji Quiz Game (Fun)
- Flexbox Playground (Design)
- Friendship Compatibility Test (Fun)
- Gamer Tag Generator (Generators)
- Gift Certificate Maker (Utility)
- Hex to HSL Converter (Design)
- Instagram Hashtag Generator (SEO)
- Meta Description Generator (SEO)
- Monster Name Generator (Generators)
- Pattern Generator (Design)
- Phone Mockup Generator (Design)
- Rap Verse Generator (Generators)
- Robots.txt Generator (SEO)
- Seating Chart Maker (Utility)
- Team Name Generator (Generators)
- Subnet Calculator (Utility)
- Badge Maker (Utility)
- Bucket List Idea Generator (Fun)
- CSS Button Generator (Design)
- CSS Grid Playground (Design)
- Emoticon Maker (Utility)
- Fat Intake Calculator (Health)
- Formal Letter Generator (Generators)
- Headline Analyzer (SEO)
- JSON-LD Generator (SEO)
- Kinematics Calculator (Education)
- Magic Item Name Generator (Generators)
- Memorable Password Generator (Generators)
- Number Drawing Tool (Utility)
- Octal Calculator (Calculators)
- Rap Name Generator (Generators)
- Screen Resolution Tester (Utility)
- Sleep Debt Calculator (Health)
- Swimming Pace Calculator (Health)
- Telling Time Worksheet Generator (Education)
- XML Sitemap Generator (SEO)
- Fiber Intake Calculator (Health)
- Square Root Table Generator (Education)
- API Key Generator (Security)
- Blog Title Generator (SEO)
- Color Blindness Simulator (Design)
- Color Mixer Tool (Design)
- Emoji Story Maker (Fun)
- Eye Strain Timer (Utility)
- FAQ Schema Generator (SEO)
- Glassmorphism Generator (Design)
- Gradient Text Generator (Design)
- Group Expense Splitter (Utility)
- HSL to Hex Converter (Design)
- Laptop Mockup Generator (Design)
- Name Tag Maker (Utility)
- Open Graph Generator (SEO)
- Passphrase Generator (Generators)
- Password Phrase Generator (Generators)
- Reflex Timer Game (Utility)
- Scratch Card Simulator (Utility)
- SEO Title Generator (SEO)
- SEO Word Counter (SEO)
- Structured Data Generator (SEO)
- TikTok Hashtag Generator (SEO)
- Yes or No Picker (Generators)
- Meme Maker (Design)
- UTM Campaign Builder (SEO)
- Presentation Timer (Utility)
- Water Reminder Timer (Utility)
- SERP Simulator (SEO)
- JSON-LD Schema Generator (SEO)
- Open Graph Meta Tag Generator (SEO)
- Break Reminder Timer (Utility)
- Heart Rate Recovery Calculator (Health)
- Neumorphism Generator (Design)
- Product Schema Generator (SEO)
- Random PIN Generator (Generators)
- SERP Preview Simulator (SEO)
- Social Media Meta Tag Generator (SEO)
- Tint and Shade Generator (Design)
- Twitter Card Generator (SEO)
- YouTube Description Generator (SEO)
- Body Fat Calculator (Health)
- Blurred Background Generator (Design)
- Business Slogan Generator (SEO)
- CSS Clip Path Generator (Design)
- HowTo Schema Generator (SEO)
- Open Graph Preview Tester (SEO)
- Random Letter Generator (Generators)
- Title Tag Length Checker (SEO)
- Wireframe Sketcher (Design)
- RD Calculator (Finance)
- EPF Calculator (Finance)
- Electricity Cost Calculator (Finance)
- Fuel Cost Calculator (Finance)
- Paint Calculator (Calculators)
- Brick Calculator (Calculators)
- Concrete Calculator (Calculators)
- Tile Calculator (Calculators)
- Google Maps Link Generator (Generators)
- Local Business Schema Generator (SEO)
- Meta Description Length Checker (SEO)
- Secret Key Generator (Security)
- Ad Headline Generator (SEO)
- Breadcrumb Schema Generator (SEO)
- IPv4 to IPv6 Converter (Utility)
- Monochromatic Color Generator (Design)
- Random Encryption Key Generator (Security)
- Review Schema Generator (SEO)
- Secure Random Password Generator (Security)
- SVG Background Generator (Design)
- Handedness Test (Fun)
- Article Schema Generator (SEO)
- Canonical Tag Generator (SEO)
- CIDR Range Calculator (Utility)
- Color Harmony Generator (Design)
- Complementary Color Generator (Design)
- CSS Framework Color Palette (Design)
- CTA Text Generator (SEO)
- Hreflang Tag Generator (SEO)
- Invoice Number Generator (Generators)
- Local IP Address Detector (Utility)
- Random Date Generator (Generators)
- Robots.txt Tester (SEO)
- Analogous Color Generator (Design)
- Diceware Passphrase Generator (Security)
- Event Schema Generator (SEO)
- Landing Page Headline Generator (SEO)
- Online Stopwatch (Utility)

## API-only or no suitable OSS

- **Character Counter** (Text) — no-oss · No well-known permissive browser OSS for this exact counter verified; trivial native JS length counting suffices.
- **PDF to Word** (PDF) — api-only · Calibre · https://github.com/kovidgoyal/calibre · Server-only Calibre PDF->DOCX conversion (GPL-3.0, not reusable in closed commercial product); no permissive browser lib for faithful layout reconstruction
- **JSON Validator** (Developer) — no-oss · No separate famous permissive library needed; JSON.parse in try/catch is the validator (schema validation would be a different tool: Ajv).
- **Regex Tester Online** (Developer) — no-oss · regex101 (the well-known tester) is closed-source/proprietary, not reusable; browser-native RegExp only covers JS flavour, so no suitable permissive OSS tester verified.
- **Cursive Text Generator** (Text) — no-oss · Unicode styled-text character mapping (incl. combining marks); no well-known permissive browser library verified - implement mapping table natively.
- **Find and Replace Online** (Text) — no-oss · String.replace/replaceAll natively; no famous tool verified.
- **JSON Minifier** (Developer) — no-oss · No famous permissive library needed; JSON.parse + JSON.stringify(value) minifies natively.
- **Paycheck Calculator** (Finance) — api-only · US-style paycheck needs current federal/state withholding and payroll tables by jurisdiction/year; treat as external tax-table data, not a universal formula
- **URL Encoder** (Developer) — no-oss · No famous permissive library needed; native encodeURIComponent suffices.
- **ASCII Table Online** (Developer) — no-oss · Fixed radix/code conversion; native BigInt/char-code APIs suffice, no suitable well-known OSS tool verified.
- **CSS Gradient Generator** (Developer) — no-oss · CSS string generation only; no well-known permissive browser OSS tool verified - generate CSS natively.
- **Letter Counter** (Text) — no-oss · No well-known permissive browser OSS for this exact counter verified; trivial native JS counting suffices.
- **URL Decoder** (Developer) — no-oss · No famous permissive library needed; native decodeURIComponent suffices.
- **Box Shadow Generator** (Developer) — no-oss · CSS string generation only; no well-known permissive browser OSS tool verified - generate CSS natively.
- **PDF to Word converter** (PDF) — api-only · Calibre · https://github.com/kovidgoyal/calibre · Server-only Calibre PDF->DOCX conversion (GPL-3.0, not reusable in closed commercial product); no permissive browser lib for faithful layout reconstruction
- **Bold Text Generator** (Text) — no-oss · Unicode styled-text character mapping (incl. combining marks); no well-known permissive browser library verified - implement mapping table natively.
- **Border Radius Generator** (Developer) — no-oss · CSS string generation only; no well-known permissive browser OSS tool verified - generate CSS natively.
- **Keycode Finder** (Developer) — no-oss · Native KeyboardEvent (key/code/keyCode legacy) + own static table; no famous permissive browser tool verified.
- **Sort Lines Alphabetically** (Text) — no-oss · Line-splitting text transform; trivial native JS, no suitable well-known OSS tool verified.
- **Alternating Case Converter** (Text) — no-oss · Small deterministic text transform; trivial native JS, no suitable well-known OSS tool verified.
- **Essay Word Counter** (Text) — no-oss · No well-known permissive browser OSS for this exact counter verified; trivial native JS word counting suffices.
- **Paragraph Generator** (Education) — no-oss · Needs prose corpus/templates to generate readable paragraphs; no notable client-side OSS generator verified
- **Remove Line Breaks** (Text) — no-oss · Line-splitting text transform; trivial native JS, no suitable well-known OSS tool verified.
- **Small Text Generator** (Text) — no-oss · Unicode styled-text character mapping (incl. combining marks); no well-known permissive browser library verified - implement mapping table natively.
- **Text to Morse Code Converter** (Text) — no-oss · Fixed A-Z0-9 character map; only low-star Morse libraries verified (e.g. ecto/morse, 62 stars) - implement map natively (also audio playback would be own WebAudio code).
- **Duplicate Line Remover** (Text) — no-oss · Small deterministic text transform; trivial native JS, no suitable well-known OSS tool verified.
- **Italic Text Generator** (Text) — no-oss · Unicode styled-text character mapping (incl. combining marks); no well-known permissive browser library verified - implement mapping table natively.
- **Palindrome Checker** (Text) — no-oss · Small deterministic text transform; trivial native JS, no suitable well-known OSS tool verified.
- **Remove Duplicate Words** (Text) — no-oss · Small deterministic text transform; trivial native JS, no suitable well-known OSS tool verified.
- **Remove Extra Spaces** (Text) — no-oss · Small deterministic text transform; trivial native JS, no suitable well-known OSS tool verified.
- **Remove Special Characters** (Text) — no-oss · Small deterministic text transform; trivial native JS, no suitable well-known OSS tool verified.
- **Reverse Text** (Text) — no-oss · Small deterministic text transform; trivial native JS, no suitable well-known OSS tool verified.
- **Strip HTML Tags** (Text) — no-oss · No famous permissive library needed; DOMParser + textContent extraction natively is safer than regex stripping.
- **Capitalize Sentences Online** (Text) — no-oss · Small deterministic text transform; trivial native JS, no suitable well-known OSS tool verified.
- **Extract Emails from Text** (Text) — no-oss · Token extraction with own regex/tokeniser; no well-known permissive browser OSS for this exact extractor verified.
- **Flip Text Upside Down** (Text) — no-oss · Unicode styled-text character mapping (incl. combining marks); no well-known permissive browser library verified - implement mapping table natively.
- **Morse Code to Text Decoder** (Text) — no-oss · Fixed character map reversed; only low-star Morse libraries verified - implement map natively.
- **Number Base Converter** (Developer) — no-oss · No famous permissive library needed; BigInt/parseInt/toString(radix) cover binary/octal/decimal/hex natively.
- **Pig Latin Translator** (Text) — no-oss · Fixed character-map/shift algorithm; no well-known permissive browser library verified - implement natively.
- **Random Word Generator** (Education) — no-oss · Needs a wordlist corpus; no verified permissive dataset candidate selected in this audit
- **Reading Time Calculator** (Text) — no-oss · No famous permissive OSS needed; reading-time is a words-per-minute formula over own word count.
- **Strikethrough Text Generator** (Text) — no-oss · Unicode styled-text character mapping (incl. combining marks); no well-known permissive browser library verified - implement mapping table natively.
- **Text to Binary Encoder** (Text) — no-oss · Fixed per-character code conversion; implement natively (no famous tool verified).
- **PDF to Excel converter** (PDF) — api-only · pdfplumber · https://github.com/jsvine/pdfplumber · Server-side Python pdfplumber table/text extraction (MIT but not browser-runnable); self-host API only
- **Binary to Text Decoder** (Text) — no-oss · Fixed per-character code conversion; implement natively (no famous tool verified).
- **Extract URLs from Text** (Text) — no-oss · Token extraction with own regex/tokeniser; no well-known permissive browser OSS for this exact extractor verified.
- **Glitch Text Generator** (Text) — no-oss · Unicode styled-text character mapping (incl. combining marks); no well-known permissive browser library verified - implement mapping table natively.
- **Remove Empty Lines** (Text) — no-oss · Line-splitting text transform; trivial native JS, no suitable well-known OSS tool verified.
- **Reverse Words** (Text) — no-oss · Small deterministic text transform; trivial native JS, no suitable well-known OSS tool verified.
- **ROT13 Converter** (Text) — no-oss · Fixed character-map/shift algorithm; no well-known permissive browser library verified - implement natively.
- **Subtitle Editor** (Media) — no-oss · No famous actively-maintained permissive browser subtitle editor/converter lib verified (only small parsers); SRT/VTT parse own-code on parsed cues
- **Underline Text Generator** (Text) — no-oss · Unicode styled-text character mapping (incl. combining marks); no well-known permissive browser library verified - implement mapping table natively.
- **Vaporwave Text Generator** (Text) — no-oss · Unicode styled-text character mapping (incl. combining marks); no well-known permissive browser library verified - implement mapping table natively.
- **Word Occurrence Counter** (Text) — no-oss · No well-known permissive browser OSS for this exact counter verified; count occurrences natively.
- **Unlock PDF files** (PDF) — api-only · qpdf · https://github.com/qpdf/qpdf · pdf-lib cannot encrypt/decrypt; server/WASM qpdf (Apache-2.0 C++ lib) handles password protect/remove - API/self-host only, do not roll own crypto
- **Add Line Numbers Online** (Text) — no-oss · Line-splitting text transform; trivial native JS, no suitable well-known OSS tool verified.
- **BPM Tapper** (Media) — no-oss · No project needed/found: tap-tempo averaging is trivial own JS on click timestamps; no famous GitHub lib implements BPM tapper
- **Caesar Cipher Converter** (Text) — no-oss · Fixed character-map/shift algorithm; no well-known permissive browser library verified - implement natively.
- **Child BMI Calculator** (Health) — no-oss · Percentile needs CDC BMI-for-age LMS reference tables by age/sex; no notable permissive client-side library verified - needs reference data, not a bare formula
- **Circled Text Generator** (Text) — no-oss · Unicode styled-text character mapping (incl. combining marks); no well-known permissive browser library verified - implement mapping table natively.
- **Decibel Meter** (Media) — no-oss · No famous calibrated dB-meter lib found; WebAudio RMS is uncalibrated per-device/microphone - browser API only, no OSS project to reuse
- **Inverse Case Converter** (Text) — no-oss · Small deterministic text transform; trivial native JS, no suitable well-known OSS tool verified.
- **Reverse Sort Lines** (Text) — no-oss · Line-splitting text transform; trivial native JS, no suitable well-known OSS tool verified.
- **Subtitle Converter** (Media) — no-oss · No famous actively-maintained permissive browser subtitle editor/converter lib verified (only small parsers); SRT/VTT parse own-code on parsed cues
- **Text to ASCII Converter** (Text) — no-oss · Char-code conversion natively; no famous tool verified.
- **Text to Hex Converter** (Text) — no-oss · Fixed per-character code conversion; implement natively (no famous tool verified).
- **Unicode Lookup** (Developer) — no-oss · Only low-star tools verified (e.g. EmNudge/unicode-lookup, 66 stars, MIT) - not well-known; a Unicode dataset + own search UI would be required.
- **Unique Word Counter** (Text) — no-oss · No well-known permissive browser OSS for this exact counter verified; tokenise + Set natively.
- **Binary to Hex Converter** (Developer) — no-oss · No famous permissive library needed; BigInt radix conversion natively.
- **Essay Outline Generator** (Education) — api-only · Useful outlines need language generation; no notable client-side OSS generator verified - LLM API would be required for quality output
- **Guitar Chord Finder** (Media) — no-oss · No famous permissive GitHub lib implements chord-finder diagrams; chord data/UI is own build (Tone.js can only play sounding chord)
- **Hex to Binary Converter** (Developer) — no-oss · No famous permissive library needed; BigInt radix conversion natively.
- **Hex to Text Converter** (Text) — no-oss · Bytes + TextDecoder natively; no famous tool verified.
- **Leet Speak Converter** (Text) — no-oss · Fixed character-map/shift algorithm; no well-known permissive browser library verified - implement natively.
- **Lines to Comma Separated List** (Text) — no-oss · Line-splitting text transform; trivial native JS, no suitable well-known OSS tool verified.
- **Mirror Text Generator** (Text) — no-oss · Unicode styled-text character mapping (incl. combining marks); no well-known permissive browser library verified - implement mapping table natively.
- **Paragraph Counter** (Text) — no-oss · No well-known permissive browser OSS for this exact counter verified; split paragraphs on blank lines natively.
- **Remove Numbers from Text** (Text) — no-oss · Small deterministic text transform; trivial native JS, no suitable well-known OSS tool verified.
- **Repeat Text Generator** (Text) — no-oss · Small deterministic text transform; trivial native JS, no suitable well-known OSS tool verified.
- **Reverse Lines** (Text) — no-oss · Line-splitting text transform; trivial native JS, no suitable well-known OSS tool verified.
- **Thesis Statement Generator** (Education) — api-only · Useful thesis statements need language generation; no notable client-side OSS generator verified - LLM API would be required
- **Unicode Character Search** (Developer) — no-oss · Only low-star tools verified (e.g. EmNudge/unicode-lookup, 66 stars, MIT) - not well-known; a Unicode dataset + own search UI would be required.
- **URL Parser Online** (Developer) — no-oss · No famous permissive library needed; native URL/URLSearchParams APIs parse and expose components.
- **Whitespace Remover** (Text) — no-oss · Small deterministic text transform; trivial native JS, no suitable well-known OSS tool verified.
- **Words to Number Converter** (Text) — no-oss · Reverse of number-to-words needs own word parser; no well-known permissive browser library verified for this direction.
- **Zalgo Text Generator** (Text) — no-oss · Unicode styled-text character mapping (incl. combining marks); no well-known permissive browser library verified - implement mapping table natively.
- **Duplicate Word Highlighter** (Text) — no-oss · Small deterministic text transform; trivial native JS, no suitable well-known OSS tool verified.
- **Number Extractor from Text** (Text) — no-oss · Token extraction with own regex/tokeniser; no well-known permissive browser OSS for this exact extractor verified.
- **PowerPoint to PDF converter** (PDF) — api-only · LibreOffice core · https://github.com/LibreOffice/core · Server-only LibreOffice Impress conversion (GPL-3.0 core licensing, not reusable closed); no famous browser pptx renderer
- **Protect PDF with password** (PDF) — api-only · qpdf · https://github.com/qpdf/qpdf · pdf-lib cannot encrypt/decrypt; server/WASM qpdf (Apache-2.0 C++ lib) handles password protect/remove - API/self-host only, do not roll own crypto
- **Atbash Cipher Converter** (Text) — no-oss · Fixed character-map/shift algorithm; no well-known permissive browser library verified - implement natively.
- **Comma Separated List to Lines** (Text) — no-oss · Line-splitting text transform; trivial native JS, no suitable well-known OSS tool verified.
- **Shuffle Words** (Text) — no-oss · Small deterministic text transform; trivial native JS, no suitable well-known OSS tool verified.
- **Subscript Text Generator** (Text) — no-oss · Unicode styled-text character mapping (incl. combining marks); no well-known permissive browser library verified - implement mapping table natively.
- **Superscript Text Generator** (Text) — no-oss · Unicode styled-text character mapping (incl. combining marks); no well-known permissive browser library verified - implement mapping table natively.
- **User Agent Parser** (Developer) — no-oss · ua-parser-js · https://github.com/faisalman/ua-parser-js · Verified on github.com repo page 2026-12-26. FOUND BUT NOT REUSABLE: AGPL-3.0 copyleft excludes commercial closed-source reuse. AGPL-3.0 candidate recorded for transparency but excluded; parse navigator.userAgent with own code instead.
- **PDF to PowerPoint converter** (PDF) — api-only · LibreOffice core · https://github.com/LibreOffice/core · Server-only LibreOffice Impress conversion (GPL-3.0 core licensing, not reusable closed); no famous browser pptx renderer
- **Bitwise Calculator Online** (Developer) — no-oss · Fixed radix/code conversion; native BigInt/char-code APIs suffice, no suitable well-known OSS tool verified.
- **Child Growth Percentile Calculator** (Health) — no-oss · Needs CDC/WHO growth reference (LMS) tables by age/sex; no notable permissive client library verified
- **Letter Frequency Counter** (Text) — no-oss · No well-known permissive browser OSS for this exact counter verified; trivial native JS tokenisation/counting suffices.
- **Remove Letters from Text** (Text) — no-oss · Small deterministic text transform; trivial native JS, no suitable well-known OSS tool verified.
- **Remove Line Numbers** (Text) — no-oss · Line-splitting text transform; trivial native JS, no suitable well-known OSS tool verified.
- **Shuffle Lines** (Text) — no-oss · Line-splitting text transform; trivial native JS, no suitable well-known OSS tool verified.
- **Webcam Mirror** (Media) — no-oss · No GitHub project needed: CSS transform scaleX(-1) on <video> getUserMedia stream; no library implements this trivially
- **Remove watermark from PDF** (PDF) — no-oss · No famous permissive browser lib reliably removes PDF watermarks (content-stream heuristics only, often destroys content); server/proprietary tools only
- **Reverse Text Generator** (Text) — no-oss · Small deterministic text transform; trivial native JS, no suitable well-known OSS tool verified.
- **Remove Duplicate Lines** (Text) — no-oss · Line-splitting text transform; trivial native JS, no suitable well-known OSS tool verified.
- **Add Prefix to Lines** (Text) — no-oss · Line-splitting text transform; trivial native JS, no suitable well-known OSS tool verified.
- **Add Suffix to Lines** (Text) — no-oss · Line-splitting text transform; trivial native JS, no suitable well-known OSS tool verified.
- **JavaScript String Escaper** (Developer) — no-oss · No famous permissive library needed; JSON.stringify(value).slice(1,-1) escapes a JS string natively.
- **Regex Match Counter** (Developer) — no-oss · No well-known permissive browser OSS for this exact counter verified; trivial native JS tokenisation/counting suffices.
- **Remove Duplicate Sentences** (Text) — no-oss · Small deterministic text transform; trivial native JS, no suitable well-known OSS tool verified.
- **Vigenere Cipher Converter** (Text) — no-oss · Fixed character-map/shift algorithm; no well-known permissive browser library verified - implement natively.
- **Word Extractor Online** (Text) — no-oss · Token extraction with own regex/tokeniser; no well-known permissive browser OSS for this exact extractor verified.
- **Anagram Solver** (Education) — no-oss · Solver needs a dictionary wordlist (algorithm is trivial, data is the blocker); no verified permissive wordlist candidate selected
- **Child Height Predictor Calculator** (Health) — no-oss · Khamis-Roche/mid-parental methods need published coefficient/reference tables; not a self-contained known formula
- **Handwriting Practice Worksheet Generator** (Education) — no-oss · Needs a traceable handwriting font/style asset; no notable client-side OSS project verified
- **Vocabulary Flashcard Generator** (Education) — no-oss · Needs a curated vocabulary wordlist with definitions; no verified permissive dataset/library selected
- **Thumbnail Downloader** (Media) — no-oss · YouTube thumbnail URL construction only; no OSS library implements (yt-dlp is GPL server downloader for media, unrelated/not reusable)
- **Unlock PDF** (PDF) — api-only · qpdf · https://github.com/qpdf/qpdf · pdf-lib cannot encrypt/decrypt; server/WASM qpdf (Apache-2.0 C++ lib) handles password protect/remove - API/self-host only, do not roll own crypto
- **Protect PDF** (PDF) — api-only · qpdf · https://github.com/qpdf/qpdf · pdf-lib cannot encrypt/decrypt; server/WASM qpdf (Apache-2.0 C++ lib) handles password protect/remove - API/self-host only, do not roll own crypto
- **JavaScript String Unescaper** (Developer) — no-oss · No famous permissive library needed; JSON.parse quoted-string trick / Function-free unescaping natively (careful with eval).
- **Text Justifier Online** (Text) — no-oss · Small deterministic text transform; trivial native JS, no suitable well-known OSS tool verified.
- **User Agent Checker** (Utility) — no-oss · ua-parser-js · https://github.com/faisalman/ua-parser-js · Same AGPL-3.0 exclusion as Browser and OS Detector. Own parser only; displaying raw UA string needs no lib.
- **Regex Tester** (Developer) — no-oss · regex101 (the well-known tester) is closed-source/proprietary, not reusable; browser-native RegExp only covers JS flavour.
- **Escape Regex Online** (Developer) — no-oss · No well-known MIT/Apache/BSD/ISC browser-runnable OSS project implementing this exact tool was verified on GitHub (checked 2026-12-26); implement natively in JS.
- **Quoted Printable Encoder** (Developer) — no-oss · MIME quoted-printable encoding is a small fixed algorithm; no famous browser-runnable permissive library verified.
- **SEO Keyword Generator** (SEO) — api-only · Real search volume/competition/trend data has no legitimate browser OSS dataset - needs keyword API (e.g. Google Ads/DataForSEO class) with key costs. Template-only suggestion lists would be misleading if sold as SEO data.
- **Text to Octal Converter** (Text) — no-oss · Fixed per-character code conversion; implement natively (no famous tool verified).
- **Extract tables from PDF** (PDF) — api-only · pdfplumber · https://github.com/jsvine/pdfplumber · Server-side Python pdfplumber table/text extraction (MIT but not browser-runnable); self-host API only
- **Repair PDF file** (PDF) — api-only · qpdf · https://github.com/qpdf/qpdf · qpdf --check/--replace-input repairs damaged PDFs server-side/WASM (Apache-2.0); no browser JS lib
- **Quoted Printable Decoder** (Developer) — no-oss · MIME quoted-printable decoding is a small fixed algorithm; no famous browser-runnable permissive library verified.
- **Image to Base64 converter** (Image & Media) — no-oss · Native browser FileReader/canvas dataURL only; no GitHub library needed or famous project implements this trivial conversion
- **PNG to ICO converter** (Image & Media) — no-oss · No famous verified browser ICO codec lib found (ICO decode is native <img> in browsers; PNG-in-ICO encode is trivial own container code)
- **Base64 to image converter** (Image & Media) — no-oss · Native browser FileReader/canvas dataURL only; no GitHub library needed or famous project implements this trivial conversion
- **PDF to EPUB converter** (PDF) — api-only · Calibre · https://github.com/kovidgoyal/calibre · Server-only Calibre ebook conversion (GPL-3.0, not usable in closed commercial product)
- **Long Tail Keyword Generator** (SEO) — api-only · Same as SEO Keyword Generator: credible long-tail volume/difficulty needs a data API. Question-template expansions from a seed phrase alone are build-trivial but must not be marketed as volume data.
- **Research Question Generator** (Education) — api-only · Useful research questions need topic/language generation; no notable client-side OSS generator verified - LLM API would be required
- **EPUB to PDF converter** (PDF) — api-only · Calibre · https://github.com/kovidgoyal/calibre · Server-only Calibre ebook conversion (GPL-3.0, not usable in closed commercial product)
- **PDF table to Excel extractor** (PDF) — api-only · pdfplumber · https://github.com/jsvine/pdfplumber · Server-side Python pdfplumber table/text extraction (MIT but not browser-runnable); self-host API only
- **PDF to SVG converter** (PDF) — no-oss · No famous permissive GitHub browser lib for vector SVG reconstruction; PDF.js renders raster canvas only - server/proprietary converters only
- **Inflation Calculator** (Finance) — api-only · Needs a CPI series over time (e.g. BLS/FRED CPI API or a fetched static CPI dataset); finance.js IAR only adjusts a return, it does not supply CPI data
- **Alt Text Generator** (SEO) — api-only · Meaningful image alt text needs a vision ML model/API. Filename/EXIF-derived alt text is build-trivial fallback - label which mode ships.
- **Browser and OS Detector** (Utility) — no-oss · ua-parser-js · https://github.com/faisalman/ua-parser-js · Famous ua-parser-js is now AGPL-3.0 (GitHub API) - excluded by reuse criteria (AGPL = not reusable). Write own small parser on navigator.userAgentData (Chromium) + UA-string regex fallback; do not copy AGPL code/patterns wholesale.
- **ICO to PNG converter** (Image & Media) — no-oss · No famous verified browser ICO codec lib found (ICO decode is native <img> in browsers; PNG-in-ICO encode is trivial own container code)
- **Optimize PDF for web** (PDF) — api-only · qpdf · https://github.com/qpdf/qpdf · qpdf --linearize is canonical web-optimization; server/WASM C++ only (Apache-2.0), no pure-JS equivalent
- **ODT to PDF converter** (PDF) — api-only · LibreOffice core · https://github.com/LibreOffice/core · Server-only LibreOffice Writer conversion (GPL-3.0 core licensing, not reusable closed); no famous browser ODT renderer
