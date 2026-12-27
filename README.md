# M Chaturved Tejas: portfolio website

A one-page portfolio with a 3D character, scroll animations and a project list.

**Built with:** React 18, TypeScript, Vite, Three.js (React Three Fiber), Rapier physics, GSAP

## Credit and licence

The design, the 3D scene and most of the code come from the portfolio template by **[Moncy Yohannan](https://www.moncy.dev)**. I changed the content, the project section and the branding, and fixed several problems.

The template is under the [Personal Portfolio License](LICENSE). It is **not** open source: it does not allow copying the whole site, commercial use, or use of the original 3D assets without permission.

## Run it

You need Node.js 20.19 or newer.

```bash
npm install
npm run dev
```

`npm run build` puts the finished site into `dist/`. It must be served from the root of a domain (for example with Vercel or Netlify), because the pictures use addresses that start with `/`.

## Where to change things

| What | File |
|---|---|
| Name and title | `src/components/Landing.tsx` |
| Projects | `src/components/Work.tsx` |
| Experience | `src/components/Career.tsx` |
| Contact details | `src/components/Contact.tsx`, `src/components/Navbar.tsx`, `src/components/SocialIcons.tsx` |
| Resume | `public/ATS_MCT_3.pdf` |

## Limits

- The 3D parts are large (about 1.2 MB compressed). They load after the page text. Phones skip the 3D tech stack.
- Browsers without 3D support show the page without the character.
- There are no automated tests. Every push checks the code style, the types and the build.
