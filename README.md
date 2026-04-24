# CAT SCORM Template

This package is now a reusable SCORM 1.2 template.

## Credit-awarding version

The root folder is the credit-awarding template. It still initializes SCORM, launches in an LMS, and marks the SCO complete only after the learner reaches the end and confirms completion.

Update these items for a new activity:

1. Change the activity title in `xml/pdfs.xml` and `imsmanifest.xml`.
2. Replace the entries in `xml/pdfs.xml` with your own PDF or HTML content in the order you want it displayed.
3. Add your real files to the `pdf` folder and remove the placeholder HTML files if you do not need them.
4. If you want a custom external link page, edit `pdf/replace-with-your-link.html`.

## No-credit version

The `no-credit-template` folder contains an alternate package that launches the same way but does not call `SCORM_SetCompleted()`.

Use that version when the LMS should allow access without granting learner credit.
