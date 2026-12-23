# Fatima Zahra — Portfolio

A personal portfolio adapted from the MIT-licensed [Magic UI portfolio template](https://github.com/magicuidesign/portfolio) (upstream revision `5ef12e4c8bd0de3e22e89c2181ee77a35925ec8b`). Includes its reusable Motion blur/fade transitions, dock, flickering grid, Radix accordion and icon components, plus its locally bundled typefaces. Demo author portraits, employer logos, example projects and example blog posts were deliberately removed and replaced with Fatima's original professional content and public CFPB case-study material. See LICENSE for the original template license and attribution.

- Local: `pnpm install --frozen-lockfile`, then `pnpm dev`
- Build: `pnpm build`
- Vercel root directory: `portfolio` when hosted within the credit-card complaint project repository
- Edit résumé content in `src/data/resume.tsx` and homepage sections in `src/app/page.tsx`.
- The standalone credit-card case study is in `public/case-study`.

No private employer files are included. Published portfolio work metrics are from the résumé supplied by Fatima; modeled financial outcomes in the credit-card case study are illustrative, not realized savings.

### Visual system
The portfolio and published case study use an original web glass material inspired by Apple's [Liquid Glass materials guidance](https://developer.apple.com/design/human-interface-guidelines/materials), with a cool blue palette, layered translucent surfaces, reflected edges, and restrained hover responses. The icon set uses [Lucide](https://lucide.dev/) (ISC), included as an installed dependency, alongside existing social-brand symbols. The shared material supplies reduced-transparency and browser fallback rules; the report imagery and analytical data are unchanged.
