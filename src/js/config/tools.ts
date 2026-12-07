// This file centralizes the definition of all available tools, organized by category.
const baseCategories = [
  {
    name: 'Popular Tools',
    tools: [
      {
        href: import.meta.env.BASE_URL + 'edit-pdf-text.html',
        name: 'Edit PDF Text',
        icon: 'ph-cursor-text',
        subtitle:
          'Rewrite body text directly on the page with updated fonts and layout that reflows as you type.',
      },
      {
        href: import.meta.env.BASE_URL + 'pdf-workflow.html',
        name: 'PDF Workflow Builder',
        icon: 'ph-tree-structure',
        subtitle:
          'Chain conversion steps together using a drag-and-drop canvas instead of repeating jobs by hand.',
      },
      {
        href: import.meta.env.BASE_URL + 'pdf-multi-tool.html',
        name: 'PDF Multi Tool',
        icon: 'ph-pencil-ruler',
        subtitle:
          'Handle merging, splitting, rotating, and page cleanup from one screen when a single tool is not enough.',
      },
      {
        href: import.meta.env.BASE_URL + 'merge-pdf.html',
        name: 'Merge PDF',
        icon: 'ph-browsers',
        subtitle:
          'Glue several PDFs end to end into one document and keep existing bookmarks when possible.',
      },
      {
        href: import.meta.env.BASE_URL + 'split-pdf.html',
        name: 'Split PDF',
        icon: 'ph-scissors',
        subtitle:
          'Pull out page ranges from a PDF and save them as a smaller file.',
      },
      {
        href: import.meta.env.BASE_URL + 'compress-pdf.html',
        name: 'Compress PDF',
        icon: 'ph-lightning',
        subtitle:
          'Shrink oversized PDFs so they fit email attachments and chat uploads.',
      },
      {
        href: import.meta.env.BASE_URL + 'edit-pdf.html',
        name: 'PDF Editor',
        icon: 'ph-pencil-simple',
        subtitle:
          'Mark up PDFs with highlights, notes, shapes, and redactions without desktop software.',
      },
      {
        href: import.meta.env.BASE_URL + 'jpg-to-pdf.html',
        name: 'JPG to PDF',
        icon: 'ph-file-jpg',
        subtitle:
          'Turn JPEG photos into a single PDF, ready to print or share.',
      },
      {
        href: import.meta.env.BASE_URL + 'sign-pdf.html',
        name: 'Sign PDF',
        icon: 'ph-pen-nib',
        subtitle:
          'Place a handwritten, typed, or imported signature on any page.',
      },
      {
        href: import.meta.env.BASE_URL + 'crop-pdf.html',
        name: 'Crop PDF',
        icon: 'ph-crop',
        subtitle: 'Cut away extra white space or margins around each page.',
      },
      {
        href: import.meta.env.BASE_URL + 'extract-pages.html',
        name: 'Extract Pages',
        icon: 'ph-squares-four',
        subtitle: 'Export only the pages you need into new PDF files.',
      },
      {
        href: import.meta.env.BASE_URL + 'organize-pdf.html',
        name: 'Duplicate & Organize',
        icon: 'ph-files',
        subtitle:
          'Copy, shuffle, or drop pages to rebuild the page order you want.',
      },
      {
        href: import.meta.env.BASE_URL + 'delete-pages.html',
        name: 'Delete Pages',
        icon: 'ph-trash',
        subtitle: 'Cut unwanted pages out of a PDF in a few clicks.',
      },
    ],
  },
  {
    name: 'Edit & Annotate',
    tools: [
      {
        href: import.meta.env.BASE_URL + 'edit-pdf.html',
        name: 'PDF Editor',
        icon: 'ph-pencil-simple',
        subtitle:
          'Mark up PDFs with highlights, notes, shapes, and redactions without desktop software.',
      },
      {
        href: import.meta.env.BASE_URL + 'edit-pdf-text.html',
        name: 'Edit PDF Text',
        icon: 'ph-cursor-text',
        subtitle:
          'Rewrite body text directly on the page with updated fonts and layout that reflows as you type.',
      },
      {
        href: import.meta.env.BASE_URL + 'bookmark.html',
        name: 'Edit Bookmarks',
        icon: 'ph-bookmark',
        subtitle:
          'Create, rename, import, or export navigational bookmarks inside a PDF.',
      },
      {
        href: import.meta.env.BASE_URL + 'table-of-contents.html',
        name: 'Table of Contents',
        icon: 'ph-list',
        subtitle:
          'Build a contents page automatically from existing PDF bookmarks.',
      },
      {
        href: import.meta.env.BASE_URL + 'page-numbers.html',
        name: 'Page Numbers',
        icon: 'ph-list-numbers',
        subtitle:
          'Print consistent page numbers in the footer or header of every sheet.',
      },
      {
        href: import.meta.env.BASE_URL + 'add-page-labels.html',
        name: 'Add Page Labels',
        icon: 'ph-text-aa',
        subtitle:
          'Define custom page labels such as roman numerals or prefixed sections.',
      },
      {
        href: import.meta.env.BASE_URL + 'bates-numbering.html',
        name: 'Bates Numbering',
        icon: 'ph-hash',
        subtitle:
          'Stamp unique Bates identifiers across a document set for legal production.',
      },
      {
        href: import.meta.env.BASE_URL + 'add-watermark.html',
        name: 'Add Watermark',
        icon: 'ph-drop',
        subtitle:
          'Layer repeating text or a logo image across pages to discourage copying.',
      },
      {
        href: import.meta.env.BASE_URL + 'header-footer.html',
        name: 'Header & Footer',
        icon: 'ph-paragraph',
        subtitle:
          'Repeat titles, dates, or filenames at the top or bottom of each page.',
      },
      {
        href: import.meta.env.BASE_URL + 'invert-colors.html',
        name: 'Invert Colors',
        icon: 'ph-circle-half',
        subtitle: 'Swap light and dark colors for easier night reading.',
      },
      {
        href: import.meta.env.BASE_URL + 'scanner-effect.html',
        name: 'Scanner Effect',
        icon: 'ph-scan',
        subtitle:
          'Add subtle noise and contrast so a digital PDF resembles a paper scan.',
      },
      {
        href: import.meta.env.BASE_URL + 'adjust-colors.html',
        name: 'Adjust Colors',
        icon: 'ph-sliders-horizontal',
        subtitle:
          'Tune brightness, contrast, and saturation sliders on PDF page content.',
      },
      {
        href: import.meta.env.BASE_URL + 'background-color.html',
        name: 'Background Color',
        icon: 'ph-palette',
        subtitle:
          'Fill page backgrounds with a solid color behind existing content.',
      },
      {
        href: import.meta.env.BASE_URL + 'text-color.html',
        name: 'Change Text Color',
        icon: 'ph-eyedropper',
        subtitle: 'Recolor selected text without leaving the browser.',
      },
      {
        href: import.meta.env.BASE_URL + 'sign-pdf.html',
        name: 'Sign PDF',
        icon: 'ph-pen-nib',
        subtitle:
          'Place a handwritten, typed, or imported signature on any page.',
      },
      {
        href: import.meta.env.BASE_URL + 'add-stamps.html',
        name: 'Add Stamps',
        icon: 'ph-stamp',
        subtitle:
          'Place ready-made or custom stamp images on forms and contracts.',
      },
      {
        href: import.meta.env.BASE_URL + 'remove-annotations.html',
        name: 'Remove Annotations',
        icon: 'ph-eraser',
        subtitle:
          'Delete comments, sticky notes, and markup layers from a PDF.',
      },
      {
        href: import.meta.env.BASE_URL + 'crop-pdf.html',
        name: 'Crop PDF',
        icon: 'ph-crop',
        subtitle: 'Cut away extra white space or margins around each page.',
      },
      {
        href: import.meta.env.BASE_URL + 'form-filler.html',
        name: 'PDF Form Filler',
        icon: 'ph-pencil-line',
        subtitle:
          'Complete interactive PDF forms, including many legacy XFA layouts.',
      },
      {
        href: import.meta.env.BASE_URL + 'form-creator.html',
        name: 'Create PDF Form',
        icon: 'ph-file-plus',
        subtitle: 'Drop text fields onto a blank PDF to make a fillable form.',
      },
      {
        href: import.meta.env.BASE_URL + 'remove-blank-pages.html',
        name: 'Remove Blank Pages',
        icon: 'ph-file-minus',
        subtitle:
          'Find and remove pages that contain almost no visible content.',
      },
    ],
  },
  {
    name: 'Convert to PDF',
    tools: [
      {
        href: import.meta.env.BASE_URL + 'image-to-pdf.html',
        name: 'Images to PDF',
        icon: 'ph-images',
        subtitle:
          'Batch assorted image formats into one or more PDF documents.',
      },
      {
        href: import.meta.env.BASE_URL + 'jpg-to-pdf.html',
        name: 'JPG to PDF',
        icon: 'ph-file-jpg',
        subtitle:
          'Turn JPEG photos into a single PDF, ready to print or share.',
      },
      {
        href: import.meta.env.BASE_URL + 'png-to-pdf.html',
        name: 'PNG to PDF',
        icon: 'ph-file-png',
        subtitle: 'Bundle PNG graphics into a PDF with layout controls.',
      },
      {
        href: import.meta.env.BASE_URL + 'webp-to-pdf.html',
        name: 'WebP to PDF',
        icon: 'ph-image',
        subtitle: 'Convert modern WebP pictures into a standard PDF album.',
      },
      {
        href: import.meta.env.BASE_URL + 'svg-to-pdf.html',
        name: 'SVG to PDF',
        icon: 'ph-file-svg',
        subtitle: 'Render vector SVG artwork into fixed-layout PDF pages.',
      },
      {
        href: import.meta.env.BASE_URL + 'bmp-to-pdf.html',
        name: 'BMP to PDF',
        icon: 'ph-image',
        subtitle: 'Wrap bitmap BMP files in a portable PDF container.',
      },
      {
        href: import.meta.env.BASE_URL + 'heic-to-pdf.html',
        name: 'HEIC to PDF',
        icon: 'ph-device-mobile',
        subtitle:
          'Open iPhone HEIC shots and save them as a widely compatible PDF.',
      },
      {
        href: import.meta.env.BASE_URL + 'tiff-to-pdf.html',
        name: 'TIFF to PDF',
        icon: 'ph-image',
        subtitle: 'Merge TIFF scans, including multi-page stacks, into PDF.',
      },
      {
        href: import.meta.env.BASE_URL + 'txt-to-pdf.html',
        name: 'Text to PDF',
        icon: 'ph-text-t',
        subtitle: 'Wrap plain .txt files in a printable PDF layout.',
      },
      {
        href: import.meta.env.BASE_URL + 'markdown-to-pdf.html',
        name: 'Markdown to PDF',
        icon: 'ph-markdown-logo',
        subtitle: 'Preview Markdown notes and export them as styled PDF pages.',
      },
      {
        href: import.meta.env.BASE_URL + 'json-to-pdf.html',
        name: 'JSON to PDF',
        icon: 'ph-file-code',
        subtitle: 'Pretty-print JSON data into a readable PDF report.',
      },
      {
        href: import.meta.env.BASE_URL + 'odt-to-pdf.html',
        name: 'ODT to PDF',
        icon: 'ph-file',
        subtitle: 'Render OpenDocument Writer files as shareable PDFs.',
      },
      {
        href: import.meta.env.BASE_URL + 'csv-to-pdf.html',
        name: 'CSV to PDF',
        icon: 'ph-file-csv',
        subtitle: 'Lay out spreadsheet rows from CSV as a formatted PDF table.',
      },
      {
        href: import.meta.env.BASE_URL + 'rtf-to-pdf.html',
        name: 'RTF to PDF',
        icon: 'ph-file-text',
        subtitle:
          'Convert rich-text RTF manuscripts into PDF for distribution.',
      },
      {
        href: import.meta.env.BASE_URL + 'word-to-pdf.html',
        name: 'Word to PDF',
        icon: 'ph-microsoft-word-logo',
        subtitle: 'Export Word-compatible documents (DOCX, DOC, ODT) to PDF.',
      },
      {
        href: import.meta.env.BASE_URL + 'excel-to-pdf.html',
        name: 'Excel to PDF',
        icon: 'ph-microsoft-excel-logo',
        subtitle:
          'Snapshot Excel or LibreOffice sheets (XLSX, XLS, ODS) as PDF.',
      },
      {
        href: import.meta.env.BASE_URL + 'powerpoint-to-pdf.html',
        name: 'PowerPoint to PDF',
        icon: 'ph-microsoft-powerpoint-logo',
        subtitle: 'Save slide decks (PPTX, PPT, ODP) as a PDF handout.',
      },
      {
        href: import.meta.env.BASE_URL + 'xps-to-pdf.html',
        name: 'XPS to PDF',
        icon: 'ph-scan',
        subtitle: 'Translate Microsoft XPS or OXPS print files into PDF.',
      },
      {
        href: import.meta.env.BASE_URL + 'mobi-to-pdf.html',
        name: 'MOBI to PDF',
        icon: 'ph-book-open-text',
        subtitle: 'Turn Kindle MOBI ebooks into PDF pages you can annotate.',
      },
      {
        href: import.meta.env.BASE_URL + 'epub-to-pdf.html',
        name: 'EPUB to PDF',
        icon: 'ph-book-open-text',
        subtitle: 'Reflow EPUB books into a fixed PDF edition.',
      },
      {
        href: import.meta.env.BASE_URL + 'fb2-to-pdf.html',
        name: 'FB2 to PDF',
        icon: 'ph-book-bookmark',
        subtitle: 'Convert FictionBook FB2 novels into a printable PDF.',
      },
      {
        href: import.meta.env.BASE_URL + 'cbz-to-pdf.html',
        name: 'CBZ to PDF',
        icon: 'ph-book-open',
        subtitle: 'Unpack comic CBZ or CBR archives into a linear PDF.',
      },
      {
        href: import.meta.env.BASE_URL + 'wpd-to-pdf.html',
        name: 'WPD to PDF',
        icon: 'ph-file-text',
        subtitle: 'Open legacy WordPerfect WPD files and save them as PDF.',
      },
      {
        href: import.meta.env.BASE_URL + 'wps-to-pdf.html',
        name: 'WPS to PDF',
        icon: 'ph-file-text',
        subtitle: 'Convert Kingsoft WPS documents into PDF format.',
      },
      {
        href: import.meta.env.BASE_URL + 'xml-to-pdf.html',
        name: 'XML to PDF',
        icon: 'ph-file-code',
        subtitle: 'Lay out structured XML content as a human-readable PDF.',
      },
      {
        href: import.meta.env.BASE_URL + 'pages-to-pdf.html',
        name: 'Pages to PDF',
        icon: 'ph-file-text',
        subtitle: 'Export Apple Pages documents to cross-platform PDF.',
      },
      {
        href: import.meta.env.BASE_URL + 'odg-to-pdf.html',
        name: 'ODG to PDF',
        icon: 'ph-image',
        subtitle: 'Convert OpenDocument Drawing diagrams into PDF.',
      },
      {
        href: import.meta.env.BASE_URL + 'ods-to-pdf.html',
        name: 'ODS to PDF',
        icon: 'ph-table',
        subtitle: 'Print OpenDocument Calc spreadsheets to PDF.',
      },
      {
        href: import.meta.env.BASE_URL + 'odp-to-pdf.html',
        name: 'ODP to PDF',
        icon: 'ph-presentation',
        subtitle: 'Save OpenDocument Impress slides as a PDF package.',
      },
      {
        href: import.meta.env.BASE_URL + 'pub-to-pdf.html',
        name: 'PUB to PDF',
        icon: 'ph-book-open',
        subtitle: 'Render Microsoft Publisher layouts as PDF for printing.',
      },
      {
        href: import.meta.env.BASE_URL + 'vsd-to-pdf.html',
        name: 'VSD to PDF',
        icon: 'ph-git-branch',
        subtitle: 'Export Visio diagrams (VSD, VSDX) into PDF for reviewers.',
      },
      {
        href: import.meta.env.BASE_URL + 'psd-to-pdf.html',
        name: 'PSD to PDF',
        icon: 'ph-image',
        subtitle:
          'Flatten Photoshop PSD designs into PDF pages, including batches.',
      },
      {
        href: import.meta.env.BASE_URL + 'email-to-pdf.html',
        name: 'Email to PDF',
        icon: 'ph-envelope',
        subtitle: 'Archive .eml or Outlook .msg messages as PDF records.',
      },
    ],
  },
  {
    name: 'Convert from PDF',
    tools: [
      {
        href: import.meta.env.BASE_URL + 'pdf-to-jpg.html',
        name: 'PDF to JPG',
        icon: 'ph-file-image',
        subtitle: 'Rasterize every PDF page to a JPEG image file.',
      },
      {
        href: import.meta.env.BASE_URL + 'pdf-to-png.html',
        name: 'PDF to PNG',
        icon: 'ph-file-image',
        subtitle: 'Save each PDF page as a lossless PNG graphic.',
      },
      {
        href: import.meta.env.BASE_URL + 'pdf-to-webp.html',
        name: 'PDF to WebP',
        icon: 'ph-file-image',
        subtitle: 'Produce compact WebP images from PDF pages.',
      },
      {
        href: import.meta.env.BASE_URL + 'pdf-to-bmp.html',
        name: 'PDF to BMP',
        icon: 'ph-file-image',
        subtitle: 'Export pages as uncompressed BMP bitmaps.',
      },
      {
        href: import.meta.env.BASE_URL + 'pdf-to-tiff.html',
        name: 'PDF to TIFF',
        icon: 'ph-file-image',
        subtitle: 'Generate TIFF scans from PDF pages, one file per page.',
      },
      {
        href: import.meta.env.BASE_URL + 'pdf-to-cbz.html',
        name: 'PDF to CBZ',
        icon: 'ph-book-open',
        subtitle: 'Package PDF pages into a CBZ comic archive.',
      },
      {
        href: import.meta.env.BASE_URL + 'pdf-to-svg.html',
        name: 'PDF to SVG',
        icon: 'ph-file-code',
        subtitle: 'Trace each page into SVG vector output when possible.',
      },
      {
        href: import.meta.env.BASE_URL + 'pdf-to-csv.html',
        name: 'PDF to CSV',
        icon: 'ph-file-csv',
        subtitle: 'Pull table data out of a PDF and download it as CSV.',
      },
      {
        href: import.meta.env.BASE_URL + 'pdf-to-excel.html',
        name: 'PDF to Excel',
        icon: 'ph-microsoft-excel-logo',
        subtitle: 'Send detected tables into an Excel XLSX workbook.',
      },
      {
        href: import.meta.env.BASE_URL + 'pdf-to-greyscale.html',
        name: 'PDF to Greyscale',
        icon: 'ph-palette',
        subtitle:
          'Remove color information so the PDF prints in black and white.',
      },
      {
        href: import.meta.env.BASE_URL + 'pdf-to-json.html',
        name: 'PDF to JSON',
        icon: 'ph-file-code',
        subtitle: 'Serialize PDF structure and text into JSON for scripts.',
      },
      {
        href: import.meta.env.BASE_URL + 'pdf-to-word.html',
        name: 'PDF to Word',
        icon: 'ph-microsoft-word-logo',
        subtitle: 'Rebuild PDF content as an editable Word document.',
      },
      {
        href: import.meta.env.BASE_URL + 'extract-images.html',
        name: 'Extract Images',
        icon: 'ph-download-simple',
        subtitle: 'Save every embedded picture from a PDF to your disk.',
      },
      {
        href: import.meta.env.BASE_URL + 'pdf-to-markdown.html',
        name: 'PDF to Markdown',
        icon: 'ph-markdown-logo',
        subtitle: 'Turn PDF paragraphs and tables into Markdown text.',
      },
      {
        href: import.meta.env.BASE_URL + 'prepare-pdf-for-ai.html',
        name: 'Prepare PDF for AI',
        icon: 'ph-sparkle',
        subtitle:
          'Export cleaned text chunks formatted for RAG or LLM ingestion.',
      },
      {
        href: import.meta.env.BASE_URL + 'pdf-to-text.html',
        name: 'PDF to Text',
        icon: 'ph-text-aa',
        subtitle: 'Copy all selectable text from a PDF into a .txt file.',
      },
    ],
  },
  {
    name: 'Organize & Manage',
    tools: [
      {
        href: import.meta.env.BASE_URL + 'ocr-pdf.html',
        name: 'OCR PDF',
        icon: 'ph-barcode',
        subtitle:
          'Run optical character recognition so scanned pages become searchable.',
      },
      {
        href: import.meta.env.BASE_URL + 'merge-pdf.html',
        name: 'Merge PDF',
        icon: 'ph-browsers',
        subtitle:
          'Glue several PDFs end to end into one document and keep existing bookmarks when possible.',
      },
      {
        href: import.meta.env.BASE_URL + 'alternate-merge.html',
        name: 'Alternate & Mix Pages',
        icon: 'ph-shuffle',
        subtitle: 'Interleave pages from multiple PDFs in a custom order.',
      },
      {
        href: import.meta.env.BASE_URL + 'duplex-collate.html',
        name: 'Duplex Collate',
        icon: 'ph-arrows-vertical',
        subtitle:
          'Fix duplex scans so fronts and backs read in proper sequence.',
      },
      {
        href: import.meta.env.BASE_URL + 'organize-pdf.html',
        name: 'Organize & Duplicate',
        icon: 'ph-files',
        subtitle:
          'Copy, shuffle, or drop pages to rebuild the page order you want.',
      },
      {
        href: import.meta.env.BASE_URL + 'overlay-pdf.html',
        name: 'PDF Overlay',
        icon: 'ph-stack-simple',
        subtitle:
          'Stack one PDF on top of another for comparison or letterhead.',
      },
      {
        href: import.meta.env.BASE_URL + 'add-attachments.html',
        name: 'Add Attachments',
        icon: 'ph-paperclip',
        subtitle: 'Pack supporting files inside the PDF as attachments.',
      },
      {
        href: import.meta.env.BASE_URL + 'extract-attachments.html',
        name: 'Extract Attachments',
        icon: 'ph-download',
        subtitle: 'Download embedded attachments bundled as a ZIP archive.',
      },
      {
        href: import.meta.env.BASE_URL + 'edit-attachments.html',
        name: 'Edit Attachments',
        icon: 'ph-paperclip-horizontal',
        subtitle: 'List, preview, or delete files stored inside a PDF.',
      },
      {
        href: import.meta.env.BASE_URL + 'pdf-multi-tool.html',
        name: 'PDF Multi Tool',
        icon: 'ph-pencil-ruler',
        subtitle:
          'Handle merging, splitting, rotating, and page cleanup from one screen when a single tool is not enough.',
      },
      {
        href: import.meta.env.BASE_URL + 'pdf-layers.html',
        name: 'PDF OCG',
        icon: 'ph-stack-simple',
        subtitle: 'Show, hide, or edit optional content groups (OCG layers).',
      },
      {
        href: import.meta.env.BASE_URL + 'extract-tables.html',
        name: 'Extract Tables',
        icon: 'ph-table',
        subtitle:
          'Grab table regions and export them as CSV, JSON, or Markdown.',
      },
      {
        href: import.meta.env.BASE_URL + 'split-pdf.html',
        name: 'Split PDF',
        icon: 'ph-scissors',
        subtitle:
          'Pull out page ranges from a PDF and save them as a smaller file.',
      },
      {
        href: import.meta.env.BASE_URL + 'divide-pages.html',
        name: 'Divide Pages',
        icon: 'ph-columns',
        subtitle: 'Split individual pages into separate columns or rows.',
      },
      {
        href: import.meta.env.BASE_URL + 'extract-pages.html',
        name: 'Extract Pages',
        icon: 'ph-squares-four',
        subtitle: 'Export only the pages you need into new PDF files.',
      },
      {
        href: import.meta.env.BASE_URL + 'delete-pages.html',
        name: 'Delete Pages',
        icon: 'ph-trash',
        subtitle: 'Cut unwanted pages out of a PDF in a few clicks.',
      },
      {
        href: import.meta.env.BASE_URL + 'add-blank-page.html',
        name: 'Add Blank Page',
        icon: 'ph-file-plus',
        subtitle: 'Drop a new empty sheet before or after any page.',
      },
      {
        href: import.meta.env.BASE_URL + 'reverse-pages.html',
        name: 'Reverse Pages',
        icon: 'ph-sort-descending',
        subtitle: 'Flip the entire page sequence from last to first.',
      },
      {
        href: import.meta.env.BASE_URL + 'rotate-pdf.html',
        name: 'Rotate PDF',
        icon: 'ph-arrow-clockwise',
        subtitle: 'Rotate selected pages by 90-degree steps.',
      },
      {
        href: import.meta.env.BASE_URL + 'rotate-custom.html',
        name: 'Rotate by Custom Degrees',
        icon: 'ph-arrows-clockwise',
        subtitle: 'Set an exact rotation angle for stubborn scanned pages.',
      },
      {
        href: import.meta.env.BASE_URL + 'n-up-pdf.html',
        name: 'N-Up PDF',
        icon: 'ph-squares-four',
        subtitle: 'Fit two or more pages on one printed sheet to save paper.',
      },
      {
        href: import.meta.env.BASE_URL + 'pdf-booklet.html',
        name: 'PDF Booklet',
        icon: 'ph-book-open',
        subtitle: 'Reorder spreads so you can print and fold a booklet.',
      },
      {
        href: import.meta.env.BASE_URL + 'combine-single-page.html',
        name: 'Combine to Single Page',
        icon: 'ph-arrows-out-line-vertical',
        subtitle: 'Concatenate all pages into one very tall scrolling page.',
      },
      {
        href: import.meta.env.BASE_URL + 'view-metadata.html',
        name: 'View Metadata',
        icon: 'ph-info',
        subtitle:
          'Read title, author, and other document properties stored in the file.',
      },
      {
        href: import.meta.env.BASE_URL + 'edit-metadata.html',
        name: 'Edit Metadata',
        icon: 'ph-file-code',
        subtitle: 'Update author, title, keywords, and other info fields.',
      },
      {
        href: import.meta.env.BASE_URL + 'pdf-to-zip.html',
        name: 'PDFs to ZIP',
        icon: 'ph-file-zip',
        subtitle: 'Zip together multiple PDFs for a single download.',
      },
      {
        href: import.meta.env.BASE_URL + 'compare-pdfs.html',
        name: 'Compare PDFs',
        icon: 'ph-git-diff',
        subtitle: 'Open two PDFs beside each other to spot visual differences.',
      },
      {
        href: import.meta.env.BASE_URL + 'posterize-pdf.html',
        name: 'Posterize PDF',
        icon: 'ph-notepad',
        subtitle: 'Slice an oversized poster page into printable tiles.',
      },
    ],
  },
  {
    name: 'Optimize & Repair',
    tools: [
      {
        href: import.meta.env.BASE_URL + 'compress-pdf.html',
        name: 'Compress PDF',
        icon: 'ph-lightning',
        subtitle:
          'Shrink oversized PDFs so they fit email attachments and chat uploads.',
      },
      {
        href: import.meta.env.BASE_URL + 'pdf-to-pdfa.html',
        name: 'PDF to PDF/A',
        icon: 'ph-archive',
        subtitle:
          'Convert ordinary PDFs into archival PDF/A for long-term storage.',
      },
      {
        href: import.meta.env.BASE_URL + 'fix-page-size.html',
        name: 'Fix Page Size',
        icon: 'ph-ruler',
        subtitle: 'Normalize mixed page sizes to one consistent dimension.',
      },
      {
        href: import.meta.env.BASE_URL + 'linearize-pdf.html',
        name: 'Linearize PDF',
        icon: 'ph-gauge',
        subtitle:
          'Restructure a PDF so the first pages display quickly in a browser.',
      },
      {
        href: import.meta.env.BASE_URL + 'page-dimensions.html',
        name: 'Page Dimensions',
        icon: 'ph-ruler',
        subtitle:
          'Report width, height, orientation, and units for every page.',
      },
      {
        href: import.meta.env.BASE_URL + 'remove-restrictions.html',
        name: 'Remove Restrictions',
        icon: 'ph-link-break',
        subtitle:
          'Clear printing or editing locks on signed or protected PDFs when permitted.',
      },
      {
        href: import.meta.env.BASE_URL + 'repair-pdf.html',
        name: 'Repair PDF',
        icon: 'ph-wrench',
        subtitle:
          'Attempt recovery when a PDF will not open or reports errors.',
      },
      {
        href: import.meta.env.BASE_URL + 'rasterize-pdf.html',
        name: 'Rasterize PDF',
        icon: 'ph-image',
        subtitle: 'Burn pages to images so text can no longer be selected.',
      },
      {
        href: import.meta.env.BASE_URL + 'deskew-pdf.html',
        name: 'Deskew PDF',
        icon: 'ph-perspective',
        subtitle:
          'Straighten crooked scans detected by automatic skew correction.',
      },
      {
        href: import.meta.env.BASE_URL + 'font-to-outline.html',
        name: 'Font to Outline',
        icon: 'ph-text-outdent',
        subtitle:
          'Convert fonts to outlines to avoid missing-font surprises on print.',
      },
    ],
  },
  {
    name: 'Secure PDF',
    tools: [
      {
        href: import.meta.env.BASE_URL + 'protect-pdf.html',
        name: 'Protect PDF',
        icon: 'ph-lock',
        subtitle: 'Lock a PDF with a password and AES encryption.',
      },
      {
        href: import.meta.env.BASE_URL + 'sanitize-pdf.html',
        name: 'Sanitize PDF',
        icon: 'ph-broom',
        subtitle:
          'Strip scripts, metadata, comments, and other hidden payloads.',
      },
      {
        href: import.meta.env.BASE_URL + 'unlock-pdf.html',
        name: 'Unlock PDF',
        icon: 'ph-lock-open',
        subtitle:
          'Remove an opening password you know so the file opens freely.',
      },
      {
        href: import.meta.env.BASE_URL + 'flatten-pdf.html',
        name: 'Flatten PDF',
        icon: 'ph-stack',
        subtitle:
          'Bake form entries and annotations into the page so they cannot be edited.',
      },
      {
        href: import.meta.env.BASE_URL + 'remove-metadata.html',
        name: 'Remove Metadata',
        icon: 'ph-file-x',
        subtitle: 'Erase hidden document properties for safer sharing.',
      },
      {
        href: import.meta.env.BASE_URL + 'change-permissions.html',
        name: 'Change Permissions',
        icon: 'ph-shield-check',
        subtitle: 'Allow or block printing, copying, and editing on a PDF.',
      },
      {
        href: import.meta.env.BASE_URL + 'digital-sign-pdf.html',
        name: 'Digital Signature',
        icon: 'ph-certificate',
        subtitle:
          'Apply a certificate-based digital signature recognized by validators.',
      },
      {
        href: import.meta.env.BASE_URL + 'validate-signature-pdf.html',
        name: 'Validate Signature',
        icon: 'ph-seal-check',
        subtitle:
          'Check whether signatures are intact and view signer certificates.',
      },
      {
        href: import.meta.env.BASE_URL + 'timestamp-pdf.html',
        name: 'Timestamp PDF',
        icon: 'ph-clock',
        subtitle:
          'Attach a trusted RFC 3161 timestamp proving when the file existed.',
      },
    ],
  },
];

const getToolIdFromHref = (href: string): string => {
  const match = href.match(/\/([^/]+)\.html$/);
  return match?.[1] ?? href;
};

export const categories = baseCategories.map((category) => ({
  ...category,
  tools: category.tools.map((tool) => ({
    ...tool,
    id: getToolIdFromHref(tool.href),
  })),
}));
