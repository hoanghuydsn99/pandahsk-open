# 🐼 PANDA HSK Open

### Open-source Chinese learning tools for Vietnamese learners and developers

PANDA HSK Open is the open-source initiative of PANDA HSK, an independently developed educational technology project based in Vietnam.

Our mission is to make Chinese language learning more accessible, structured, and effective through reusable educational tools, transparent learning algorithms, and Vietnamese-language support.

## Try it offline · Dùng thử

Download the repository ZIP, extract it and open **index.html** in a browser. No server or account is required.

1. **Pinyin** — type `ni3 hao3` → **nǐ hǎo**. Use `v` or `u:` for ü and 0 or 5 for neutral tones. The converter checks tone notation and vowel placement. It does not verify syllables against a dictionary or apply tone sandhi.
2. **Từ vựng** — paste three tab-separated columns from a spreadsheet (Hanzi, numeric Pinyin, Vietnamese gloss), without a header. Try [sample.tsv](sample.tsv). Click **Kiểm tra** for line numbers and duplicate readings. Translations require human review.
3. **Thẻ ôn tập** — click **Tạo bộ thẻ** to study valid rows or use the ten built-in cards. Reveal each answer and choose Quên / Khó / Nhớ / Dễ. FSRS schedules the next review. Reloading clears all progress and custom data.

**Tiếng Việt** — Giải nén và mở `index.html`. Nhập Pinyin có số hoặc dán ba cột từ Excel vào mục Từ vựng. Chọn Kiểm tra rồi Tạo bộ thẻ. Dữ liệu chỉ tồn tại trong phiên hiện tại.

## Development

Use Node.js 24+ and npm. Run these commands in the repository folder.

```sh
npm ci
npm test
npm run build
```

Edit `tools.cjs` for the reusable functions, `ui.js` for interactions and `template.html` for styles and structure. The build embeds the sample TSV, ts-fsrs 6.0.1 and license notices into the standalone HTML. Rebuild after edits.

```js
const { convert, validate } = require('./tools.cjs')
console.log(convert('shui3')) // shuǐ
console.log(validate('书\\tshu1\\tSách').rows)
```

## 🌏 Why PANDA HSK?

Chinese language learners often rely on multiple disconnected platforms for vocabulary, grammar, pronunciation, dictionaries, and spaced repetition.

Vietnamese-speaking learners also face challenges finding educational resources that combine accurate Vietnamese explanations with structured Chinese language learning.

PANDA HSK aims to help address these challenges through accessible educational technology.

## 📚 Open-Source Modules

| Module | Description | Status |
|--------|-------------|--------|
| Pinyin Toolkit | Pinyin normalization and tone validation | v0.1.0 |
| Vocabulary Validator | Vocabulary structure and consistency checks | v0.1.0 |
| HSK Data Tools | Educational dataset processing utilities | Planned |
| Spaced Repetition | FSRS-based learning examples | v0.1.0 |
| Chinese Text Utilities | Chinese text processing tools | Planned |
| Learning Components | Reusable educational UI components | Planned |
| Sample Datasets | Original Chinese–Vietnamese learning examples | v0.1.0 |

## 🚀 Parent Project

PANDA HSK is a broader Chinese language learning platform currently undergoing development and pre-production validation.

Its planned educational content scope includes:

- HSK Levels 1–6
- Approximately 5,400 vocabulary entries
- Approximately 16,200 contextual example sentences
- Approximately 459 grammar topics
- Interactive learning exercises
- Adaptive spaced repetition
- Personalized learning progress
- Chinese–Vietnamese dictionary
- Pronunciation practice
- Responsive web experiences

The main application is maintained separately in a private repository.

This public repository is dedicated to independently reusable, open-source educational tools.

## 🛠 Technology

- JavaScript, HTML and CSS
- Node.js test runner
- [ts-fsrs](https://github.com/open-spaced-repetition/ts-fsrs)

## 🗺 Roadmap

### Phase 1 — Foundation

- [x] Initialize public repository
- [x] Define project scope
- [x] Establish contribution guidelines
- [x] Configure automated testing

### Phase 2 — Language Utilities

- [x] Implement Pinyin tone validation
- [x] Implement Pinyin normalization
- [x] Develop vocabulary validation tools
- [x] Publish original sample datasets

### Phase 3 — Learning Technology

- [x] Create spaced repetition examples
- [ ] Develop reusable learning components
- [ ] Publish integration examples

### Phase 4 — Community

- [ ] Expand English and Vietnamese documentation
- [ ] Improve accessibility
- [ ] Support community contributions
- [ ] Publish reusable packages

## 🤝 Contributing

See [contribution guidelines](CONTRIBUTING.md). Contributions, suggestions, bug reports, and educational feedback are welcome.

We are particularly interested in contributions related to:

- Chinese language processing
- Vietnamese localization
- Educational accessibility
- Spaced repetition algorithms
- TypeScript development
- Educational content quality assurance

## 🔒 Privacy and Security

This repository is intended to contain reusable educational tools and original sample data.

Production credentials, private user information, internal administrative systems, and proprietary educational datasets are excluded.

## 📄 License

Original source code in this repository is available under the MIT License.

Third-party dependencies and resources remain subject to their respective licenses.

## 👨‍💻 Maintainer

**Hoàng Huy**

Independent Developer & Designer

Vietnam 🇻🇳

GitHub: https://github.com/hoanghuydsn99

---

Built with ❤️ in Vietnam for Chinese language learners.

