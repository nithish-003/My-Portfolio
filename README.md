# Nithish Kumar Bathuru — AI & Machine Learning Portfolio
my portfolio link - https://roaring-madeleine-cd8736.netlify.app
A responsive React and Vite portfolio featuring education, skills, projects, internships, certifications, and contact information.

## Requirements

- Node.js 20.19+ (or 22.12+)
- npm

## Local development

```sh
npm install
npm run dev
```

## Checks and production build

```sh
npm run lint
npm run build
npm run preview
```

Vite writes the production site to `dist/`.

## Optional assets and email

- Add a real profile photo at `public/images/profile.png`, then set `profileImagePath` in `src/sections/Hero.jsx` to `'/images/profile.png'`. The Hero currently displays its built-in illustration.
- The resume PDF is imported from `src/assets/documents/Nithish_Resume_Formatted.pdf` and included in Vite's production output.
- Certificate files belong in `public/certificates/`. Set each certificate's `assetPath` in `src/data/certifications.js` after adding the actual file.
- EmailJS is optional. Configure `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY` in a local `.env.local` file or in the deployment platform's environment variables. The template uses `from_name`, `from_email`, `reply_to`, `subject`, and `message`. Without these variables, the contact form opens a mailto draft; the visitor must send it manually.

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Keep the detected **Vite** framework settings. The build command is `npm run build` and the output directory is `dist`.
4. Add the three EmailJS environment variables in the Vercel project settings if using EmailJS.
5. Select **Deploy**. Vercel provides a live `*.vercel.app` URL after the build succeeds.

The site uses in-page hash navigation and does not require a custom SPA rewrite.

## Deploy to Netlify

The included `netlify.toml` runs `npm run build` and publishes `dist/`. Vite bundles the imported resume PDF into that output.
