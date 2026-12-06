# M Vishal · Engineering Portfolio

A React, TypeScript and Vite portfolio with Tailwind CSS, Framer Motion, and six routed engineering case studies.

## Run locally

Use Node.js 24 LTS with npm.

```sh
npm ci
npm run dev
```

```sh
npm run lint
npm run typecheck
npm run build
npm run preview
```

Open the `/Portfolio/` path shown by Vite.

## Deploy on GitHub Pages

1. Create the public repository [Vishal8500/Portfolio](https://github.com/Vishal8500/Portfolio) if it does not already exist.
2. Put the contents of this portfolio directory at the repository root, including `.github/workflows/deploy.yml` and `package-lock.json`.
3. In the repository, open **Settings > Pages** and set **Source** to **GitHub Actions**.
4. Push to `main` and open the **Actions** tab to check the deployment. The workflow runs `npm ci`, lints and builds the app, and publishes `dist` to [vishal8500.github.io/Portfolio/](https://vishal8500.github.io/Portfolio/).

Vite uses `/Portfolio/` as the base for this project site. Case-study links use hash routes such as `/Portfolio/#/projects/histoai`, so direct visits and refreshes work with the same static index file. This setup uses GitHub Pages for a public repository and needs no backend or database.

## Update the content

- Update biographical details, experience, skills and recognition in `src/data.ts`. Set `VITE_SHOW_PHONE=true` to display the configured number.
- Edit `src/projects.ts` to update descriptions, metrics, stacks and conceptual architecture flows. Each unique slug defines a case-study route. Add a `repository` field only after verifying its URL.
- Replace `public/images/profile.jpg` and export matching 480 px and 960 px versions as `profile-480.webp` and `profile-960.webp` in the same folder. Use the same crop in all versions and update image alt text in `src/Home.tsx` if the scene changes.
- Add the actual PDFs as `public/resumes/M_Vishal_Resume_1_Page.pdf` and `public/resumes/M_Vishal_Resume_2_Page.pdf`. Restart the development server or redeploy after adding the files. The site displays View and Download actions for each PDF it finds at build time. Until then, visitors can request a copy by email.
- Set `VITE_PUBLICATION_URL` to override the verified Frontiers article link.

## Contact form

1. In EmailJS, add Gmail under Email Services and authorize the sending account with Google's sign-in flow.
2. Create a contact template. Set **To Email** to `vishalmahender8@gmail.com`, **From Email** to the service default, **From Name** to `{{from_name}}`, **Reply-To** to `{{reply_to}}`, and **Subject** to `{{subject}}`. Include `{{message}}` in the body. Keep the recipient fixed in the template.
3. Set `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY` in `.env.local` for local development and as GitHub Actions repository **Variables** for deployments. Restrict the deployed origins in EmailJS and rebuild the site. Use only the public key in Vite variables.

The form validates required fields and uses a honeypot and client throttling for EmailJS submissions. Until all three EmailJS settings are provided, it opens a prefilled draft in the visitor's email app. The visitor sends the draft from their own email account.
