# Jigyasa Rathi | Portfolio

A personal portfolio with an interactive die-cut portrait, animated hero, curated GitHub projects and an AI assistant that answers questions about my work.

## Features

- **Animated hero:** typed name, rotating roles and a layered sticker-style portrait that reacts to the cursor
- **AI assistant:** answers with Google Gemini through a server function, with built-in replies as a backup
- **Projects:** searchable, expandable list with architecture notes and repository links
- **Skills, About, Experience, Resume and Contact:** each opens as its own view
- **Design:** black and neutral palette with a lavender accent, Plus Jakarta Sans and an animated wave background
- **Accessibility:** keyboard-friendly controls and support for reduced motion

## Tech stack

React, Vite, Motion, plain CSS, selected [React Bits](https://reactbits.dev) components, Vercel Functions and the Gemini API.

## Getting started

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

| Command | Purpose |
|---|---|
| `npm run dev` | Development server, including the AI function |
| `npm run build` | Production build in `dist/` |
| `npm run preview` | Preview the build (the AI function does not run here) |

## AI assistant setup

1. Create an API key at [Google AI Studio](https://aistudio.google.com).
2. Create `.env.local` in the project root (see `env.example`):

   ```
   GEMINI_API_KEY=your-key
   ```

3. Restart `npm run dev`.

`GEMINI_MODEL` is optional and overrides the default model set in `api/chat.js`.

Never commit the key, place it in `src/` or prefix it with `VITE_`.

## Deploying to Vercel

1. Push the project to GitHub.
2. Import the repository in Vercel and keep the Vite preset.
3. Add `GEMINI_API_KEY` under **Settings → Environment Variables**.
4. Deploy. Redeploy after changing any variable.

## Updating content

| To change | Edit |
|---|---|
| Projects | `src/data/projects.js` |
| Skills | `src/data/skills.js` |
| Social links | `src/data/socials.js` |
| What the AI knows | `api/_profile.js` |
| Backup replies | `src/data/knowledge.js`, `src/lib/banter.js` |
| About and Experience text | `src/components/` |
| Resume | `public/resume.pdf` and its preview `public/images/resume-1.jpg` |

## Project structure

```
api/              Server function for the assistant
public/           Images, icons and resume
src/components/   Page sections and UI
src/data/         Projects, skills, links and backup answers
src/lib/          Assistant logic, routing and effects
src/styles.css    All styling
```

## Troubleshooting

Open `/api/chat` on your site (or on the local dev server).

| Result | Meaning |
|---|---|
| `"keyConfigured": true` | The key is set. If answers still look scripted, check the function logs for a Gemini error. |
| `"keyConfigured": false` | Add the key, then restart or redeploy. |
| Not found, or the homepage | The `api/` function is not running. |

## Notes

- Visitor questions are sent to Google. Free-tier data may be used to improve its products.
- `public/resume.pdf` is publicly downloadable, including any contact details in it.
- React Bits components keep their own licence: `src/components/reactbits/LICENSE.md`.

## Contact

[Email](mailto:jigyasarathi2806@gmail.com) · [LinkedIn](https://linkedin.com/in/jigyasa-rathi) · [GitHub](https://github.com/jigyasarathi)
