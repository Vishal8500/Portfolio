# M Vishal · Portfolio

A weekend project built with OpenAI Codex. I wanted one place to share my work, experience, and resume, with a homepage that felt like my own.

**[Explore the live portfolio](https://vishal8500.github.io/Portfolio/)** · [Download my resume](Resume/M%20Vishal%20-%20Resume%20%281pg%29%20-Final.docx) · [Connect on LinkedIn](https://www.linkedin.com/in/vishal-mahender-2b2448278/)

[![Desktop portfolio showing the gold wireframe scan over the hero portrait](docs/portfolio-desktop.webp)](https://vishal8500.github.io/Portfolio/)

<details>
  <summary>See the iPhone-sized layout</summary>

  <img src="docs/portfolio-iphone.webp" alt="Mobile portfolio showing the headline, resume button, and portrait" width="330">
</details>

## What you can explore

- **Interactive portrait.** Hover over the desktop hero to reveal a gold wireframe traced from my photo. Touch devices and reduced-motion settings use the still portrait.
- **Project case studies.** Seven projects with architecture diagrams, benchmark results where available, and links to their repositories.
- **Experience and resume.** Expand experience highlights or download my one-page Word resume directly from the site.
- **Live footer count.** A shared page-view total updates on refresh and checks for new views every 15 seconds while the page is visible.

Built with **React, TypeScript, Vite, Tailwind CSS, Framer Motion, and React Router**. Hosted on GitHub Pages.

## Run locally

Use Node.js 24 LTS.

```sh
npm ci
npm run dev
```

Open the `/Portfolio/` URL printed by Vite. To check the source and preview the production build, run:

```sh
npm run lint
npm run typecheck
npm run build
npm run preview
```

## Maintain the portfolio

| To update | Edit |
| --- | --- |
| Profile, experience, skills, education, and recognition | [`src/data.ts`](src/data.ts). Set `VITE_SHOW_PHONE=true` to display the configured number. |
| Projects, results, and repository links | [`src/projects.ts`](src/projects.ts). Each slug defines its case-study route. |
| Project architecture illustrations | [`src/ProjectArchitecture.tsx`](src/ProjectArchitecture.tsx) |
| Portrait and scan overlay | [`public/images/`](public/images/). Keep matching crops for the JPEG and both WebP variants. Rebuild the wireframe if the crop or photo changes. |
| Resume download | Replace the [Word document](Resume/M%20Vishal%20-%20Resume%20%281pg%29%20-Final.docx). If the filename changes, update the import and download filename in [`src/Home.tsx`](src/Home.tsx). |
| Publication link | Set `VITE_PUBLICATION_URL` to override the Frontiers article link. |

## Deployment

The [GitHub Actions workflow](.github/workflows/deploy.yml) installs dependencies, runs lint and the production build, and publishes `dist` on pushes to `main`. It also supports manual runs from the Actions tab. In repository settings, **Pages → Source** must be set to **GitHub Actions**.

The GitHub Pages base path is `/Portfolio/`. Hash routes such as `/Portfolio/#/projects/histoai` support direct links and browser refreshes on static hosting. The live footer uses [Count API](https://countapi.mileshilliard.com/) for the shared total.

<details>
  <summary>Optional EmailJS setup</summary>

  1. Add Gmail under EmailJS **Email Services** and authorize the sending account.
  2. Set the contact template's recipient to `vishalmahender8@gmail.com` and use the service's default sender address. Use `{{from_name}}` for the sender name, `{{reply_to}}` for Reply-To, `{{subject}}` for the subject, and `{{message}}` in the body.
  3. Configure `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY` in `.env.local` and in GitHub Actions repository **Variables**. Restrict the allowed origins in EmailJS. Vite exposes these settings to the browser, so use only the public key.

  The form falls back to a prefilled email draft until all three settings are available.
</details>
