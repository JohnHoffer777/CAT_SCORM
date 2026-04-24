# No-Credit SCORM Template

This package launches like the main template but intentionally does not award learner credit.

The learner still reaches the end of the package and confirms completion, but `js/custom.js` writes an incomplete status before closing instead of calling `SCORM_SetCompleted()`.

Update the same content files as the main template:

1. Change the activity title in `xml/pdfs.xml` and `imsmanifest.xml`.
2. Replace the entries in `xml/pdfs.xml` with your own PDF or HTML content.
3. Add your real files to the `pdf` folder.
