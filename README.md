# PDF Compressor — Web Edition

A static, client-side PDF compressor designed for GitHub Pages. It uses PDF.js to render PDF pages and jsPDF to rebuild compressed PDFs. Files are processed in the browser and are not uploaded to a server.

## Features

- Compress one or multiple PDF files in the browser.
- Set a target size for each output file.
- Choose between high, balanced, and strong compression.
- Uses a staged strategy: maximize resolution first, then reduce JPEG quality, then use grayscale as a fallback.
- No application server or file upload is required.

## Publish on GitHub Pages

1. Keep `index.html`, `style.css`, `app.js`, and this README in the repository root.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select **main** and **/(root)**, then Save.
5. Wait for the Pages deployment and open the URL shown in Settings → Pages.

## Run locally

You can serve the files with Python:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Notes and limitations

- Requires an internet connection to load PDF.js, jsPDF, and the Cairo/Inter fonts from their CDNs.
- PDFs are rasterized into page images. This can reduce size substantially, but selectable/searchable text, links, forms, bookmarks, accessibility structure, and some document metadata are not preserved. Output is not suitable when those features must remain intact.
- Target size is best-effort. Some PDFs cannot reach a very small target without unacceptable quality loss; in that case the smallest generated result is offered and clearly labeled.
- Processing happens locally in the browser; large or very long PDFs may require substantial device memory.
- This browser implementation is a practical web adaptation, not a byte-for-byte port of the original Python compression engine.

## Third-party components

This project loads third-party components at runtime from external CDNs; their source code is not vendored in this repository. Each component remains under its own license and is not relicensed by this project's license.

- [PDF.js 3.11.174](https://github.com/mozilla/pdf.js) — Apache-2.0.
- [jsPDF 2.5.1](https://github.com/parallax/jsPDF) — MIT.
- [Cairo and Inter fonts](https://fonts.google.com/) — distributed under the SIL Open Font License (OFL); see the individual font family pages for their notices.

See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for component links and license references.

## License

The original source code in this repository is licensed under the **GNU General Public License v3.0 only (GPL-3.0-only)**. You may use, modify, and redistribute it under the terms of the [GNU GPL v3.0](LICENSE).

The GPL license for this repository does not replace or change the separate licenses of third-party components loaded from CDNs. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

SPDX-License-Identifier: GPL-3.0-only
