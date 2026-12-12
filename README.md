# PDF Compressor — Web Edition

A static, client-side PDF compressor designed for GitHub Pages. It uses PDF.js to render PDF pages and jsPDF to rebuild compressed PDFs. Files are processed in the browser and are not uploaded to a server.

## Publish on GitHub Pages
1. Upload `index.html`, `style.css`, `app.js`, and this README to the root of your repository (the `main` branch).
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select **main** and **/(root)**, then Save.
5. Wait for the Pages deployment and open the URL shown in Settings → Pages.

## Notes and limitations
- Requires an internet connection to load PDF.js, jsPDF, and the optional Google Font from their CDNs.
- PDFs are rasterized into page images. This can reduce size substantially, but selectable/searchable text, links, forms, bookmarks, accessibility structure, and some document metadata are not preserved. Output is not suitable when those features must remain intact.
- Target size is best-effort. Some PDFs cannot reach a very small target without unacceptable quality loss; in that case the smallest generated result is offered and clearly labeled.
- Processing happens locally in the browser; large or very long PDFs may require substantial device memory.
- This browser implementation is a practical web adaptation, not a byte-for-byte port of the original Python compression engine.
