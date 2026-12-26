# Build Priority Summary

Source of truth: `docs/tools-ondevice.csv` (946 tools) joined on normalized `tool_name` with `docs/tools-1000/competitors-master.csv` and `docs/tools-1000/reuse-ondevice-master.csv`. Full ranked data: `build-priority-master.csv` (same folder).

## Join stats

- Base tools: 946 | competitor rows: 946 | reuse rows: 946
- Matched to competitors: 946/946 — no unmatched
- Matched to reuse: 946/946 — no unmatched
- Orphan competitor rows (no base tool): 0
- Orphan reuse rows (no base tool): 0

## Scoring

`build_score = round(est_monthly_searches x reuse multiplier)` — reuse x1.0, build-trivial x0.9, embed-only x0.85, no-oss x0.55, api-only x0.25. Sorted by build_score desc, then est_monthly_searches desc (tool_name asc as deterministic tie-break). `priority_rank` is 1..946 in that order.

build_lane mapping: reuse -> "OSS library", embed-only -> "Embed library", build-trivial -> "Write locally", api-only -> "Needs API (defer)", no-oss -> "Write locally (no OSS)".

## UX mode rules (first match wins)

1. File-drop specials first: "Base64 Encode/Decode File", "Color Palette/Picker from Image" -> dropzone-autostart; "PDF Metadata Editor" -> one-button; "File Encryption" -> dropzone-autostart.
2. canvas-play: name matches photo editor/collage/meme/signature/draw/annotate/sketch, logo/poster/flyer/business-card/instagram-post/thumbnail/banner/avatar/emoji/sticker/passport-photo makers, photo booth, slideshow, subtitle editor, resume/cover-letter builders, playgrounds (Flexbox/CSS Grid), mockups, badge/ID/certificate/name-tag/seating makers, pattern/wallpaper/SVG-background generators, add text/watermark/border/image/page-numbers/header/footer/stamp/signature to a file, fillable/redact/crop page ops, MP3 cutter/audio-video trimmers, combine-images-side-by-side, transparent/background editing, page reorder/organize.
3. two-pane: `diff` (word-boundary, so "Difference Calculator" stays live), compare, find and replace, Regex Tester/Match Counter, Markdown Editor, JSON Viewer, JavaScript Playground, HTML Editor (editor + preview/output panes).
4. wheel-random: wheel/spinner, `dice` word-boundary or dice roller (so Diceware stays one-button), coin flip, roulette, slot machine, scratch card, Magic 8 Ball, tarot/fortune draw, Yes-or-No / name / movie / book pickers (color/emoji/kaomoji pickers excluded).
5. realtime-test: typing/reaction/reflex/stopwatch/countdown/pomodoro/timer/alarm/metronome/piano/tuner/drum pad/soundboard/tone generator/pitch detector/decibel/spectrum/visualizer/recorders/voice changer/webcam mirror, keyboard/mouse/gamepad/screen/resolution/mic/webcam/speaker/ear/vision testers, color-blindness test/simulator, `quiz`/`game` words (Quiz Maker excluded), memory tests/games, chess clock, ambient/white-noise/rain mixers.
6. live: category Calculators/Health/Converters, or name has calculator/counter/case converters/capitalize, compatibility, password-strength/readability/keyword-density/headline-analyzer/length-checker/slug, color picker/palette/mixer/contrast/harmony/gradient/CSS visual generators (box-shadow/border-radius/clip-path/glassmorphism/buttons), fancy/bold/italic/cursive/small/strikethrough/underline/glitch/vaporwave/zalgo/circled/sub-superscript/mirror/flip/leet/ASCII-art text and handwriting type-preview transforms, morse/braille/binary/pig-latin/ROT13/Caesar-style translators, reverse/sort/shuffle/remove-duplicate-and-spacing/add-line-number/prefix/suffix text edits, CGPA/SGPA/letter-grade and number-base/timestamp/byte-size/roman-numeral/IP converters, world clock/compass/qibla/bubble level/protractor/screen ruler, emoji/symbol keyboards, periodic table, chord finder, SERP simulators, lookups/detectors.
7. dropzone-autostart: remaining PDF/Image/Image & Media category tools (whole-file convert/compress/merge/split/extract/rotate/resize), plus Media file converters/compressors/resizers/rotators/speed changers/mergers/GIF makers/reversers/loopers.
8. one-button (default): paste -> one big action -> copy/download match (formatters, encoders, hash/encryption, generators, builders, checkers, quiz/flashcard-style makers).

## Counts per build_lane

| build_lane | count |
|---|---|
| Write locally | 408 |
| OSS library | 340 |
| Write locally (no OSS) | 123 |
| Embed library | 51 |
| Needs API (defer) | 24 |

## Counts per ux_mode

| ux_mode | count |
|---|---|
| live | 367 |
| one-button | 256 |
| dropzone-autostart | 153 |
| canvas-play | 76 |
| realtime-test | 66 |
| wheel-random | 16 |
| two-pane | 12 |

## Top 50 build list

| rank | tool_name | est_monthly_searches | build_score | competitor_domain | OSS project (verdict) | ux_mode |
|---|---|---|---|---|---|---|
| 1 | Word Counter | 8100000 | 6885000 | wordcounter.net | natural (embed-only) | live |
| 2 | Percentage Calculator | 5500000 | 4950000 | omnicalculator.com | — (build-trivial) | live |
| 3 | JSON Formatter | 3680000 | 3680000 | jsonformatter.org | Prettier (reuse) | one-button |
| 4 | Mortgage Calculator | 3680000 | 3680000 | calculator.net | finance.js (reuse) | live |
| 5 | QR Code Generator | 3680000 | 3680000 | qrcode-monkey.com | QR Code generator (Nayuki) (reuse) | one-button |
| 6 | Scientific Calculator | 3680000 | 3680000 | calculator.net | mathjs (reuse) | live |
| 7 | Age Calculator | 3680000 | 3312000 | calculator.net | — (build-trivial) | live |
| 8 | BMI Calculator | 3680000 | 3312000 | calculator.net | — (build-trivial) | live |
| 9 | EMI Calculator | 2710000 | 2710000 | groww.in | finance.js (reuse) | live |
| 10 | Unit Converter | 2710000 | 2710000 | unitconverters.net | convert-units (reuse) | live |
| 11 | Calorie Calculator | 2710000 | 2439000 | calculator.net | — (build-trivial) | live |
| 12 | Merge PDF | 2240000 | 2240000 | ilovepdf.com | pdf-lib (reuse) | dropzone-autostart |
| 13 | Character Counter | 3680000 | 2024000 | charactercountonline.com | — (no-oss) | live |
| 14 | Compress PDF | 2010000 | 2010000 | ilovepdf.com | pdf-lib (reuse) | dropzone-autostart |
| 15 | Base64 Decode Text | 1650000 | 1650000 | base64decode.org | js-base64 (reuse) | one-button |
| 16 | Case Converter | 1650000 | 1650000 | convertcase.net | change-case (reuse) | live |
| 17 | Celsius to Fahrenheit Converter | 1650000 | 1650000 | rapidtables.com | convert-units (reuse) | live |
| 18 | Compound Interest Calculator | 1650000 | 1650000 | calculator.net | finance.js (reuse) | live |
| 19 | CSV to JSON Converter | 1650000 | 1650000 | codebeautify.org | PapaParse (reuse) | one-button |
| 20 | HTML Formatter | 1650000 | 1650000 | jsonformatter.org | Prettier (reuse) | one-button |
| 21 | Loan Calculator | 1650000 | 1650000 | calculator.net | finance.js (reuse) | live |
| 22 | Miles to Kilometers Converter | 1650000 | 1650000 | unitconverters.net | convert-units (reuse) | live |
| 23 | MP3 Cutter | 1650000 | 1650000 | mp3cut.net | wavesurfer.js (reuse) | canvas-play |
| 24 | Online Piano Keyboard | 1650000 | 1650000 | virtualpiano.net | Tone.js (reuse) | realtime-test |
| 25 | UUID Generator | 1650000 | 1650000 | uuidgenerator.net | uuid (reuse) | one-button |
| 26 | Percentage Increase Calculator | 1650000 | 1485000 | rapidtables.com | — (build-trivial) | live |
| 27 | Period Calculator | 1650000 | 1485000 | flo.health | — (build-trivial) | live |
| 28 | SIP Calculator | 1650000 | 1485000 | groww.in | — (build-trivial) | live |
| 29 | Emoji Search | 1650000 | 1402500 | emojipedia.org | emoji-picker-element (embed-only) | live |
| 30 | JSON to CSV Converter | 1350000 | 1350000 | jsonformatter.org | PapaParse (reuse) | one-button |
| 31 | Time Zone Converter | 1350000 | 1350000 | timeanddate.com | luxon (reuse) | live |
| 32 | Compress Image | 1220000 | 1220000 | tinypng.com | browser-image-compression (reuse) | dropzone-autostart |
| 33 | Fahrenheit to Celsius Converter | 1220000 | 1220000 | rapidtables.com | convert-units (reuse) | live |
| 34 | Fraction Calculator | 1220000 | 1220000 | calculator.net | Fraction.js (reuse) | live |
| 35 | KG to LBS Converter | 1220000 | 1220000 | unitconverters.net | convert-units (reuse) | live |
| 36 | Kilometers to Miles Converter | 1220000 | 1220000 | unitconverters.net | convert-units (reuse) | live |
| 37 | Invoice Generator | 1350000 | 1215000 | invoice-generator.com | — (build-trivial) | one-button |
| 38 | Typing Speed Test | 1240000 | 1116000 | monkeytype.com | — (build-trivial) | realtime-test |
| 39 | Base64 Encode Text | 1100000 | 1100000 | base64encode.org | js-base64 (reuse) | one-button |
| 40 | Hex to RGB Color Converter | 1100000 | 1100000 | rapidtables.com | Colord (reuse) | live |
| 41 | SHA256 Hash Generator | 1100000 | 1100000 | miniwebtool.com | CryptoJS (reuse) | one-button |
| 42 | SQL Formatter | 1100000 | 1100000 | sqlformat.org | sql-formatter (reuse) | one-button |
| 43 | XML Formatter | 1100000 | 1100000 | jsonformatter.org | @prettier/plugin-xml (reuse) | one-button |
| 44 | FD Calculator | 1220000 | 1098000 | groww.in | — (build-trivial) | live |
| 45 | GST Calculator | 1220000 | 1098000 | omnicalculator.com | — (build-trivial) | live |
| 46 | Income Tax Calculator | 1220000 | 1098000 | groww.in | — (build-trivial) | live |
| 47 | Ovulation Calculator | 1220000 | 1098000 | babycenter.com | — (build-trivial) | live |
| 48 | Simple Interest Calculator | 1220000 | 1098000 | calculator.net | — (build-trivial) | live |
| 49 | Tip Calculator | 1220000 | 1098000 | calculator.net | — (build-trivial) | live |
| 50 | Video Compressor | 1240000 | 1054000 | clideo.com | ffmpeg.wasm (embed-only) | dropzone-autostart |

## Top 20 NOT-yet-built tools by build_score (on_eggermath=no)

| priority_rank | tool_name | est_monthly_searches | build_score | competitor_domain | OSS project (verdict) | build_lane | ux_mode |
|---|---|---|---|---|---|---|---|
| 4 | Mortgage Calculator | 3680000 | 3680000 | calculator.net | finance.js (reuse) | OSS library | live |
| 6 | Scientific Calculator | 3680000 | 3680000 | calculator.net | mathjs (reuse) | OSS library | live |
| 9 | EMI Calculator | 2710000 | 2710000 | groww.in | finance.js (reuse) | OSS library | live |
| 11 | Calorie Calculator | 2710000 | 2439000 | calculator.net | — (build-trivial) | Write locally | live |
| 15 | Base64 Decode Text | 1650000 | 1650000 | base64decode.org | js-base64 (reuse) | OSS library | one-button |
| 17 | Celsius to Fahrenheit Converter | 1650000 | 1650000 | rapidtables.com | convert-units (reuse) | OSS library | live |
| 19 | CSV to JSON Converter | 1650000 | 1650000 | codebeautify.org | PapaParse (reuse) | OSS library | one-button |
| 21 | Loan Calculator | 1650000 | 1650000 | calculator.net | finance.js (reuse) | OSS library | live |
| 22 | Miles to Kilometers Converter | 1650000 | 1650000 | unitconverters.net | convert-units (reuse) | OSS library | live |
| 23 | MP3 Cutter | 1650000 | 1650000 | mp3cut.net | wavesurfer.js (reuse) | OSS library | canvas-play |
| 24 | Online Piano Keyboard | 1650000 | 1650000 | virtualpiano.net | Tone.js (reuse) | OSS library | realtime-test |
| 26 | Percentage Increase Calculator | 1650000 | 1485000 | rapidtables.com | — (build-trivial) | Write locally | live |
| 27 | Period Calculator | 1650000 | 1485000 | flo.health | — (build-trivial) | Write locally | live |
| 28 | SIP Calculator | 1650000 | 1485000 | groww.in | — (build-trivial) | Write locally | live |
| 29 | Emoji Search | 1650000 | 1402500 | emojipedia.org | emoji-picker-element (embed-only) | Embed library | live |
| 30 | JSON to CSV Converter | 1350000 | 1350000 | jsonformatter.org | PapaParse (reuse) | OSS library | one-button |
| 33 | Fahrenheit to Celsius Converter | 1220000 | 1220000 | rapidtables.com | convert-units (reuse) | OSS library | live |
| 34 | Fraction Calculator | 1220000 | 1220000 | calculator.net | Fraction.js (reuse) | OSS library | live |
| 35 | KG to LBS Converter | 1220000 | 1220000 | unitconverters.net | convert-units (reuse) | OSS library | live |
| 36 | Kilometers to Miles Converter | 1220000 | 1220000 | unitconverters.net | convert-units (reuse) | OSS library | live |

_Not-yet-built count: 887 of 946 tools._
