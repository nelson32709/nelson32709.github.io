# Nelson Murwariya — Portfolio

A responsive React portfolio built with Vite, Lucide icons and custom CSS. Designed for deployment to GitHub Pages.

## 1. Requirements
- Node.js 20+ (recommended)
- npm
- GitHub account

## 2. Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite.

## 3. Customize before publishing
Edit `src/App.jsx`:
- Update contact details in the `profile` object.
- Verify exact role names, employment dates and company history in `experience`.
- Update project descriptions and metrics to match approved, public-safe achievements.
- Replace the generic GitHub profile URL with your actual GitHub profile.
- Add your resume PDF to `public/resume.pdf` and add a download link if desired.

The current content uses the career details shared in the conversation. Confirm all dates, metrics, responsibilities and public disclosures before publishing.

## 4. Deploy to GitHub Pages

Your public website URL will be: `https://nelson32709.github.io/`
1. Use your GitHub repository: `https://github.com/nelson32709/nelson32709.github.io`.
2. Push this project to the repository's `main` branch.
3. The Vite `base` setting is configured as `/` because this is your GitHub Pages user-site repository.
4. In GitHub, open **Settings → Pages**.
5. Under **Build and deployment**, choose **GitHub Actions** if using the workflow below, or use the `gh-pages` package instructions below.

### Option A — Deploy using npm
```bash
npm install
npm run deploy
```
This publishes the built `dist` folder to the `gh-pages` branch. Then set GitHub Pages source to **Deploy from a branch**, branch `gh-pages`, folder `/ (root)`.

### Option B — GitHub Actions (recommended)
Create `.github/workflows/deploy.yml` with:
```yaml
name: Deploy portfolio to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - uses: actions/deploy-pages@v4
        id: deployment
```
Then select **GitHub Actions** under **Settings → Pages**.

## 5. Important
This is a static frontend. Contact links open email and LinkedIn; there is no backend or contact-form submission service. Google Fonts are loaded from Google Fonts and icons are bundled through `lucide-react`.
