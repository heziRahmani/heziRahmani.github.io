# Hezi Rahmani | Full Stack Developer

[![Portfolio CI/CD](https://github.com/heziRahmani/heziRahmani.github.io/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/heziRahmani/heziRahmani.github.io/actions/workflows/ci.yml)

[Live portfolio](https://hezirahmani.github.io/) · [Projects](https://hezirahmani.github.io/#/portfolio) · [Contact & résumé](https://hezirahmani.github.io/#/connect)

I build B2B software with React, C#, ASP.NET and MySQL. My work includes digital signatures, document management and automated form filling for an insurance CRM.

This repository contains my Hebrew-language portfolio. I built it with **React, TypeScript, Material UI and Vite** to give visitors a quick way to explore my work, watch a product demo and get in touch.

## Featured project

[**PhotoSorter — View the case study and demo**](https://hezirahmani.github.io/#/portfolio/photosorter)

I came back from Japan with more than 2,000 photos and videos. Sorting them by hand prompted me to design a Windows application for organizing media, finding duplicates and previewing changes before moving files.

I defined the requirements, tested the application on my own media collection and refined the workflow through successive iterations. Claude Code implemented the Python application. This repository hosts the portfolio and demo. The desktop application's source code is separate.

## Implementation notes

- **Routing on static hosting.** React Router's `HashRouter` keeps the route after the `#`. Opening or refreshing a project link requests the site root from GitHub Pages, then React renders the selected project.
- **Project data.** The project list and detail pages share the data in [src/Data/projects.ts](./src/Data/projects.ts). Each project has a dedicated URL that visitors can share.
- **Hebrew and English layout.** Right-to-left Hebrew content appears alongside English technology names, code snippets and contact details. The layout adapts to desktop, tablet and phone screens.
- **Contact options.** Visitors can download a résumé, copy an email address or open an email or WhatsApp draft. These actions work without a backend service.

## Run locally

Use Node.js 24 and npm to match the CI environment.

```bash
git clone https://github.com/heziRahmani/heziRahmani.github.io.git
cd heziRahmani.github.io
npm ci
npm run dev
```

Open the local URL printed by Vite.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run lint` | Run ESLint |
| `npm run build` | Run the TypeScript build and generate production files in `dist/` |
| `npm run preview` | Serve the latest local production build |

## CI/CD

The [GitHub Actions workflow](./.github/workflows/ci.yml) runs on pull requests targeting `main`, pushes to `main` and manual runs.

1. **Validate.** GitHub Actions installs dependencies from the lockfile, runs ESLint and builds the site.
2. **Package.** On `main`, the workflow uploads the contents of `dist/` as a GitHub Pages artifact.
3. **Deploy.** After validation succeeds, a separate job publishes that artifact to GitHub Pages.

Pull requests run validation only. To check the production build locally, run `npm run build` followed by `npm run preview`. Open a project, refresh its page, play the demo and check the résumé download.
