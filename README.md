# PDF Compressor Web

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Open%20App-brightgreen)](https://mohmd75-commits.github.io/PDF-Compressor-Web/)
[![Latest Release](https://img.shields.io/github/v/release/mohmd75-commits/PDF-Compressor-Web)](https://github.com/mohmd75-commits/PDF-Compressor-Web/releases/latest)
[![License: GPL-3.0-only](https://img.shields.io/badge/License-GPL--3.0--only-blue.svg)](LICENSE)
[![Basic project checks](https://github.com/mohmd75-commits/PDF-Compressor-Web/actions/workflows/quality.yml/badge.svg?branch=main)](https://github.com/mohmd75-commits/PDF-Compressor-Web/actions/workflows/quality.yml)

A free, browser-based PDF compressor that processes your files locally on your device. Compress one PDF or a batch of files, choose a compression preset, or set a target output size — without uploading your documents to an application server.

**[Open PDF Compressor Web](https://mohmd75-commits.github.io/PDF-Compressor-Web/)** · **[Download v1.0.0](https://github.com/mohmd75-commits/PDF-Compressor-Web/releases/tag/v1.0.0)**

## Features

- **Private, local processing:** PDF files are processed in your browser and are not sent to an application server.
- **Batch compression:** Select multiple PDF files and process them in one session.
- **Target file size:** Set a preferred output size for each compressed PDF.
- **Three compression presets:** High, Balanced, and Strong.
- **Adaptive compression:** The app searches for a suitable resolution and JPEG quality, with a grayscale fallback when needed.
- **No installation required:** Open the hosted app in a modern browser.

## How it works

The app renders each PDF page as an image, then rebuilds the document using the selected compression settings. Its adaptive strategy tries to retain as much resolution as possible while approaching the requested output size.

## Use the app

1. Open the **[Live Demo](https://mohmd75-commits.github.io/PDF-Compressor-Web/)**.
2. Select or drag and drop one or more PDF files.
3. Choose a compression preset and, if needed, enter a target file size.
4. Start compression and download the generated PDF files.

No account or application-server upload is required. An internet connection is needed to load the app's external libraries and fonts.

## Important limitations

This app uses **image-based PDF reconstruction**, not lossless structural optimization. As a result:

- Text in the output may not be selectable or searchable.
- Links, forms, bookmarks, accessibility structure, and some document metadata are not preserved.
- Very small target sizes may not be achievable without unacceptable quality loss. If the target cannot be reached, the app provides the smallest result it generated and indicates that the target was missed.
- Large or long PDFs may require significant memory and processing time on your device.

**Do not use this tool for documents that must retain searchable text, interactive elements, accessibility structure, or other original PDF internals.** Keep an original copy of important documents.

## Run locally

You can run the static app with Python's built-in HTTP server:

```bash
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

## Deploy with GitHub Pages

1. Keep `index.html`, `style.css`, `app.js`, and the supporting files in the repository root.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose the `main` branch and `/(root)`, then save.
5. Wait for deployment and open the URL shown in the Pages settings.

## Contributing

Bug reports and focused improvements are welcome. Before opening an issue, check whether a similar report already exists. When reporting a problem, include the browser, approximate PDF size and page count, the selected preset, and the steps needed to reproduce it. Do not upload or share confidential documents; use a non-sensitive sample PDF when a reproduction file is necessary.

For code changes, please open a pull request with a clear description of the change and how it was checked.

## Third-party components

The app loads third-party components at runtime from external CDNs. Their source code is not vendored in this repository, and each component remains under its own license:

- [PDF.js 3.11.174](https://github.com/mozilla/pdf.js) — Apache-2.0.
- [jsPDF 2.5.1](https://github.com/parallax/jsPDF) — MIT.
- [Cairo and Inter fonts](https://fonts.google.com/) — SIL Open Font License (OFL).

See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for details and license references.

## License

The original source code in this repository is licensed under the **GNU General Public License v3.0 only (GPL-3.0-only)**. You may use, modify, and redistribute it under the terms of the [GNU GPL v3.0](LICENSE).

The repository's GPL license does not replace or change the separate licenses of third-party components loaded from CDNs.

SPDX-License-Identifier: GPL-3.0-only
