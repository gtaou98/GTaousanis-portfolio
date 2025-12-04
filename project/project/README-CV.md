# How to Generate Your CV/Resume PDF

Your CV has been created as an HTML file for easy viewing and PDF generation.

## Option 1: Browser Print to PDF (Recommended - No Installation Needed)

1. Open the file in your browser:
   - Navigate to: `/public/resume.html`
   - Or visit: `http://localhost:5173/resume.html` when your dev server is running

2. Print to PDF:
   - Press `Ctrl+P` (Windows/Linux) or `Cmd+P` (Mac)
   - Select "Save as PDF" as the destination
   - Adjust settings:
     - Set margins to "None" or "Minimum"
     - Enable "Background graphics" 
   - Click "Save"

## Option 2: Online HTML to PDF Converter

1. Visit any of these free services:
   - https://www.sejda.com/html-to-pdf
   - https://pdfcrowd.com/html-to-pdf/
   - https://www.ilovepdf.com/html-to-pdf

2. Upload the `resume.html` file
3. Download the generated PDF

## Option 3: Command Line (If you have wkhtmltopdf installed)

```bash
wkhtmltopdf public/resume.html public/resume.pdf
```

## Your CV Location

- HTML Version: `/public/resume.html`
- Final PDF: Save as `/public/resume.pdf`

The HTML file is already print-optimized and will look professional when converted to PDF.
