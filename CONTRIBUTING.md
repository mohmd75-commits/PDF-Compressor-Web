# Contributing

Thank you for your interest in improving PDF Compressor Web.

## Before you start

- Check existing issues and pull requests to avoid duplicating work.
- For bugs, use the Bug report issue template.
- For ideas, use the Feature request issue template.
- For questions about using the app, read the README first.

## Reporting bugs

Include the browser and version, operating system, approximate PDF size and page count, compression preset, target size (if used), and clear reproduction steps.

**Never upload confidential, private, or personal PDF documents.** If a sample is necessary, create a small non-sensitive test PDF.

## Proposing changes

1. Fork the repository.
2. Create a focused branch for your change.
3. Keep pull requests limited to one topic where practical.
4. Explain what changed and why.
5. Describe the checks you performed and the browser(s) you tested.
6. Update documentation when behavior or user-facing instructions change.

## Project-specific considerations

- The app processes PDF files in the browser; do not introduce an application-server upload flow without discussing the privacy implications.
- PDF pages are reconstructed as images. Preserve and clearly document the known limitations around selectable/searchable text, links, forms, bookmarks, accessibility structure, and metadata.
- Avoid adding dependencies unless they provide a clear benefit.
- Do not include real users' documents, credentials, or other private data in commits, issues, or screenshots.

## License

By submitting a contribution, you agree that your contribution is provided under the repository's GNU General Public License v3.0 only (GPL-3.0-only), consistent with the project's licensing terms.
