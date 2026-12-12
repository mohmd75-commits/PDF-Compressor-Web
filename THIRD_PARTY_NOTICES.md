# Third-Party Notices

PDF Compressor Web loads the following third-party resources at runtime. These components are not copied into this repository; each remains governed by its own license. The project's GPL-3.0-only license does not relicense these independent components.

| Component | Version / source | License |
|---|---|---|
| PDF.js | 3.11.174, [Mozilla PDF.js](https://github.com/mozilla/pdf.js) | [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0) |
| jsPDF | 2.5.1, [parallax/jsPDF](https://github.com/parallax/jsPDF) | [MIT License](https://github.com/parallax/jsPDF/blob/master/LICENSE) |
| Cairo font | [Google Fonts](https://fonts.google.com/specimen/Cairo) | [SIL Open Font License 1.1](https://openfontlicense.org/) |
| Inter font | [Google Fonts](https://fonts.google.com/specimen/Inter) | [SIL Open Font License 1.1](https://openfontlicense.org/) |

The application references these resources by CDN URLs in `index.html` and `style.css`; it does not bundle their source files.
