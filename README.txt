# NEET 2027 Tracker — phone-installable PWA

This is a static Progressive Web App (PWA). It has a dashboard, Physics/Chemistry/Biology chapter checklist, daily To-Do list, mock-test records, and JSON backup/restore. Data is stored locally in the browser on the device.

## Important: install requires HTTPS hosting
A PWA cannot normally be installed from a ZIP or `file://` URL. Publish these files to an HTTPS host first. GitHub Pages is a free option.

## Publish using only an Android phone with GitHub
1. Download and extract this ZIP on your phone using your file manager (or an archive app).
2. Open `github.com` in Chrome and sign in / create a GitHub account.
3. Create a new **public** repository, for example `neet-2027-tracker`.
4. In the repository choose **Add file → Upload files**. Upload the contents of this folder (index.html, app.js, manifest.webmanifest, sw.js, icon.svg), not the outer folder itself. Commit the upload.
5. Open repository **Settings → Pages**.
6. Under Build and deployment, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
7. Wait for GitHub Pages to publish. The URL will look like `https://YOUR-USERNAME.github.io/neet-2027-tracker/`.
8. Open that URL in Chrome on your phone. Wait for the page to load, then use Chrome menu (⋮) → **Install app** or **Add to Home screen**.

## Features
- Chapter completion checkboxes and progress totals
- Separate subject and Class 11 / Class 12 views
- Date-based custom daily tasks: add, tick, delete
- Mock-test score log (out of 720)
- Export and import local JSON backup
- Service worker caching for offline use after first successful load

## Data and syllabus note
Data is stored on this device/browser only; it does not automatically sync. Export a backup regularly. The checklist is a broad NCERT-based starter list, not an authoritative NEET 2027 syllabus. Verify the official NTA/NMC syllabus when released.
