# Images Directory (`public/images/`)

Place all optimized project images in this directory.

## Recommended Standards

- **Format:** Convert photos and raster graphics to `.webp` (or `.avif`) before adding them here. Use `.svg` for logos and crisp vector marks.
- **Naming:** Use lowercase kebab-case filenames without spaces (for example: `hero-studio.webp`, `og-cover.webp`, `team-portrait.webp`).
- **Linking:** Reference files from `src/config/site-content.ts` using root-relative paths like `/images/hero-studio.webp`. Next.js serves everything inside `public/` from `/`.
