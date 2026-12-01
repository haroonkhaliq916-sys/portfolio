# Haroon Khaliq Portfolio

This folder is the website. It contains plain HTML, CSS and JavaScript. You can preview it immediately and upload it to GitHub Pages without installing tools or building anything.

## Preview on your computer

1. Extract `Haroon-Khaliq-Portfolio.zip` using **Extract All** on Windows or by double-clicking it on a Mac.
2. Open the extracted `Haroon-Khaliq-Portfolio` folder.
3. Double-click `index.html`. Your browser should show the homepage. Open a case study, the résumé and Creative Work to check the pages. The door animation plays on the first homepage visit in a tab. Choose Enter now to skip it or Replay intro to show it again.
4. Open **HK COFFEE** under Featured projects or select **Open website** on its card. The storefront can open directly from the extracted folder. For the most consistent cart behavior across pages, preview it on GitHub Pages or use the optional local HTTP preview below.
5. The email address is always available as a link. Clipboard and some browser media features work most reliably when served over HTTPS.

## Publish or update the site on GitHub Pages

These steps use the repository name `portfolio`. That matches the address already used in your original portfolio.

1. Sign in to GitHub as **haroonkhaliq916-sys** and open [your portfolio repository](https://github.com/haroonkhaliq916-sys/portfolio). If it does not exist, select **New repository**, name it **portfolio**, choose **Public**, and create it. Select **Add a README file** when creating it if you want GitHub to create the `main` branch for you.
2. If the repository already has a site, open **Code → Download ZIP** and keep that download as a backup. The new site replaces the old homepage, demo and résumé. If the old public repository contains the original PayKhata photos, do not carry them over. Remove old copies from the public release and review the handling of any copies already in public Git history before sharing the updated URL. Updating the visible website does not remove old commits.
3. In the repository’s **Code** tab, select the branch that Pages uses, normally **main**. Click **Add file → Upload files**. Open the extracted folder on your computer and drag its **contents** onto the upload area. Include `index.html`, `resume.html`, the PDF, `creative.html`, `plastizero.html`, `404.html`, `sitemap.xml`, and the entire `assets`, `media`, `sites`, and `work` folders. Include this README. Check that `index.html` appears at the repository root. Do not upload the ZIP or drag the outer folder as one extra level.
4. If `.nojekyll` does not appear after uploading, select **Add file → Create new file**, enter `.nojekyll` as the name, add a newline, and commit it. It's a marker that tells GitHub Pages to serve the static files directly.
5. In the commit message box, enter **Publish rebuilt developer portfolio** and select **Commit changes**. Commit to `main` if permitted. If GitHub asks you to create a pull request, create and merge it into the publishing branch.
6. In the repository, open **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**, then **main**, then **/(root)**, and click **Save**. If the existing repository deliberately publishes a different branch or folder, use that location consistently for the upload and the Pages setting.
7. Wait for the Pages deployment to finish. Watch the **Actions** tab for the Pages deployment. Open [the portfolio URL](https://haroonkhaliq916-sys.github.io/portfolio/) or click **Visit site** in **Settings → Pages**. Open it in a private browser window and on your phone. Check **Enforce HTTPS** in Pages settings when GitHub offers it.
8. If Pages shows a 404, confirm that the exact lowercase `index.html` is in the selected publishing location and that the most recent deployment succeeded. If you publish to a different domain or repository name, update the canonical and social URLs, homepage Person URL, sitemap URLs and the absolute links in `404.html` to match the new address.

### If GitHub’s browser uploader misses folders

Install [GitHub Desktop](https://desktop.github.com/). In the repository on github.com, choose **Code → Open with GitHub Desktop**, then **Clone**. Open the cloned folder and copy the extracted site's **contents** into it. Review the changes in GitHub Desktop, commit to the publishing branch, and click **Push origin**. Finish Steps 6–8 above.

### Checks after it goes live

- Check the homepage on a laptop and a phone. Open and download the résumé, follow all seven case-study links, and try the project filters.
- Open PlastiZero and navigate to The Crisis and Contact. The chart is illustrative, and there is no submission.
- On the homepage, select Watch AI videos to play the three product ads. Select View all six videos to open the complete gallery. Check captions when available and that starting a second film pauses the first.
- Open HK COFFEE from the homepage and check the catalogue, cart, and 3D studio. Open the complete Ereal Cloud and FK Fabrics sites from their respective cards.
- Check the LinkedIn, GitHub, and email links. Copy Email should either copy the address or show the manual-copy instruction.
- Open `sitemap.xml` at the published address. If you have verified the site in Search Console, submit that sitemap. PlastiZero’s concept demo is set to `noindex`; the portfolio case study remains indexable.
- Check the social preview, and run a mobile Lighthouse audit against the published URL. A local test cannot establish production speed, indexing, or headers.

## What was tested locally

Chromium checked the eleven content pages at 13 viewport widths from 320px to 1920px. Automated accessibility scans found no violations in the rules tested. The case links, project filters, résumé PDF, copy-email interaction, demo section links and checklist, six creative videos and caption tracks, and web navigation without JavaScript were checked. A custom 404 was checked with a simulated nested GitHub Pages path. HK COFFEE’s 84 routes were tested at mobile and desktop widths under a simulated GitHub Pages project path. Storefront navigation, product filters, cart, demo checkout, the WebGL studio and the link back to the portfolio passed over HTTP and from the extracted files in Chromium. The campaign video also played from the extracted files. The Ereal Cloud and FK Fabrics homepages returned HTTP 200. Screen readers, production performance and indexing still need checks on the published portfolio URL.

## Where to make later edits

- `index.html` contains the homepage, concise project cards, profile and contact.
- `sites/hk-coffee/` holds the complete ready-to-serve HK COFFEE storefront, including all HTML routes and assets. Its checkout is a demo.
- `work/` holds the full case studies. These are the primary source for long-form project facts. Update a matching homepage summary if the change affects that summary.
- `resume.html` is the online résumé. After changing it, use **Print résumé → Save as PDF** and replace `Haroon-Khaliq-Resume.pdf`.
- `creative.html` contains the films, video descriptions and credits.
- `plastizero.html` contains six directly linkable demo sections. The sample checklist has no transmission or storage.
- `assets/style.css` and `assets/plastizero.css` contain the styles. `assets/main.js` enhances the filters, copy button, résumé printing and video playback. All key navigation works without JS.
- `assets/fonts/` includes license notices for the bundled fonts. Before reusing any project or film media outside this portfolio, verify the relevant permissions.
- For an optional local HTTP preview, open a terminal in this folder and run `python -m http.server 8000`, then visit [localhost:8000](http://localhost:8000/). Press **Ctrl+C** to stop the preview.

## Only a few items are still needed

1. **Your current résumé and confirmed dates.** The included HTML and PDF résumés use the verified facts available in your files. An existing CV could add employment history, dates and scope.
2. **Approved project proof.** Send the current production/demo URLs and any shareable GitHub links, plus actual Ereal Cloud and FK Fabrics screenshots, sanitized PayKhata material if available, and AI Habit Coach team credits and screenshots. A dated demo recording or an approved code excerpt works for private projects.
3. **Creative credits and caption review.** Confirm your role on each film, usage rights for the video and audio, and any original scripts. Draft captions are included for all six creative clips. The site marks final transcript and caption review `[TO CONFIRM]`.

No metrics, dates, roles, testimonials or private project records were added without evidence. `[TO CONFIRM]` marks missing details. The portfolio includes no tracking, scheduling, or server-side contact service.

[Official steps for selecting a GitHub Pages publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
