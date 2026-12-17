# Toniyansyah Wahyudi — CV & Portfolio

A responsive static website built with HTML, CSS, and vanilla JavaScript. Open `index.html` in a browser; no build or dependencies are needed. It can be served directly by GitHub Pages.

## Updating content

- Edit `index.html` for the CV, contact information, and project cards.
- Edit `assets/css/style.css` for styling, responsive layouts, and print formatting.
- Edit `assets/js/main.js` for project filters and the accessible image preview dialog.
- Project screenshots in `assets/img/projects/` were extracted from the supplied `Portofolio With Image.pdf`. Projects without supplied screenshots use text covers. Update a card's image and its preview data attributes together.
- Original source PDFs in the repository root are ignored by Git. Both download links use `assets/documents/toniyansyah-wahyudi-cv-portfolio.pdf`, an exact copy of `CV & Portofolio - Toniyansyah Wahyudi.pdf`. Include this public copy when committing and deploying the site. Replace it when updating the CV. The image PDF supplements the project screenshots.

The Print CV button opens the browser print dialog, where visitors can print or save the CV as a PDF. The project gallery is omitted from print output; the combined CV and portfolio PDF is available for download.

## Validation

Checked in Chrome at 375px, 768px, and 1440px: no horizontal overflow, all images load, project filters show the expected counts, previews open and close with Escape, and no JavaScript errors. Print rendering was also checked.
