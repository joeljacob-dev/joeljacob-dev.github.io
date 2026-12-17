# Hosting and updating the site

The site is hosted free on **GitHub Pages**. Every time a change reaches the `main` branch on GitHub, it rebuilds and goes live by itself in about two minutes. You never upload files by hand.

## One-time setup (already done, 17 Dec 2026; kept for reference)

1. On github.com, create a new **public** repository named exactly `joeljacob-dev.github.io` (your username followed by `.github.io`). Leave it empty: no README, no licence.
   - That name is what makes the site live at `https://joeljacob-dev.github.io`. Any other repository name would put it under a sub-folder, which this site does not support. A custom domain is the alternative (see below).
2. Push this folder to it (from `E:\Portfolio`):
   ```powershell
   git remote add origin https://github.com/joeljacob-dev/joeljacob-dev.github.io.git
   git push -u origin main
   ```
   A browser window may open to sign in to GitHub the first time.
3. In the repository on GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Open the **Actions** tab and wait for "Deploy to GitHub Pages" to turn green. If it ran before step 3 and failed, click it and choose **Re-run all jobs**.
5. Visit `https://joeljacob-dev.github.io`.

## Making updates

### The easy way: edit in the browser
1. On GitHub, open the file you want to change. Almost all the words live in `src/content/profile.ts`: roles, projects, skills, achievements and contact details.
2. Click the pencil icon, make the change, then click **Commit changes**.
3. The site updates by itself in about two minutes (watch the **Actions** tab).

To replace your CV, open the `public` folder, choose **Add file → Upload files**, and upload the new PDF named exactly `Joel-Jacob-CV.pdf`.

### On your computer
```powershell
npm run dev
```
This shows the site at http://localhost:5173 while you edit. When it looks right:
```powershell
git add -A
git commit -m "Describe the change"
git push
```

### If an update fails
The Actions tab shows a red cross and the error. The old version stays online until a build succeeds, so a broken edit never takes the site down. A common cause is a missing quote or comma in `profile.ts`.

## Custom domain (optional)
If you buy a domain, for example `joeljacob.com`:
1. In the repository, go to **Settings → Pages → Custom domain**, enter the domain, and follow GitHub's DNS instructions.
2. In **Settings → Secrets and variables → Actions → Variables**, add `SITE_URL` with the value `https://joeljacob.com`, then re-run the deploy. This keeps the canonical links, sitemap and social previews correct.
