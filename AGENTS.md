# Prototype Instructions

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.

## Durable design decisions

- Latest direction (2026-09-25): prioritize matching https://linyankai.github.io/ in layout and publication formatting; use https://songwxuan.github.io/ as a secondary reference. This supersedes the previous EroNguyen/mock layout direction below wherever they conflict.
- The profile must also provide a place for personal blog posts and reflections, alongside academic work. Do not invent posts or personal opinions on the owner's behalf.
- Confirmed layout: identity on the left, academic content in the centre, and a Blog & Notes doorway on the right. About, News, Publications, Work Experience, and Awards are sections on one page, reached by anchor links.
- Blog & Notes opens in a new tab and contains photographs, long-form blogs, short posts, reflections, and experience sharing. Follow the editorial photo/text presentation of Alex Cornell and Ghost Journal, using the same light/dark palette and synchronizing theme changes between tabs.
- Blog & Notes uses the same real content in development and production. No demo entries, Preview labels, Photos/Experience categories, or Explore the journal copy. Keep only the blog index and actual article links; omit filters/search until needed. First article: Life at 22, about university life. The owner must supply personal narrative; do not fabricate it.

- The selected visual source is `reference/selected-dark-mock.png`.
- Use the identity `Nguyen Thanh Thai (Thomas NG)` and the short brand `Thomas NG`.
- Keep the compact EroNguyen-inspired two-column hero, plain news rows, and horizontal publication rows.
- Support exactly two themes: `mono` (light) and `dark`; dark remains the first-visit default. Retired cyan preferences fall back to dark.
- Light uses the Yankai Lin system font stack, white canvas, charcoal text, blue links, red (#b41b1b) highlights, and gold/yellow Awards decoration. Dark uses navy with accessible red, blue, and gold accents. Apply the same font stack to profile and journal.
- Do not publish invented affiliations, degrees, employers, awards, citations, authors, venues, paper links, or dated news.
- Interaction logic follows the public Ero Nguyen pattern: sticky/scrolled navigation, section reveal, active-section tracking, restrained typewriter copy, and a canvas particle background. Keep the implementation original and theme-aware.
- Motion must respect `prefers-reduced-motion`; particles become static and decorative motion is disabled.
- Use the user-provided `public/assets/thomas-ng-portrait.jpg` as the confirmed portrait in the brand and hero.


- Typography must match the actual Yankai Lin source, not just font family: root/body 16px below 768px and 18px from 768px, section titles 1.563rem, publication titles 1.1em bold, publication body line-height 1.6. Light palette uses #494e52 body, #333 lists, #377d98 paper links, #52adc8 general links, #b41b1b highlights and #a02020 paper distinctions.
- Every award has a short, smaller explanatory caption. Odon Vallet 2026 and Outstanding Thesis (10/10) were confirmed directly by the user. Do not invent a thesis title, awarding unit, ranking, or exact award date.
- Personal academic content is sourced from D:/Thai/CV and D:/Thai/InfoNTT; LinkedIn URL is https://www.linkedin.com/in/thomasng015. Do not publish identity documents, residential addresses, birth dates, or private student details. Company-named CV folders are applications, not evidence of employment.

- Latest color clarification: KEEP the Yankai Lin red decorative accents, including 6x32px section markers (#b41b1b in light mode), active navigation underline and small decorative rules. Limit RED TEXT only: ordinary About copy, role, headings and routine news remain neutral; exceptional achievements may use red (Odon Vallet news, first-place paper distinction). Retain restrained gold treatment for Dean’s List and Odon Vallet awards. Do not interpret reduced red text as removal of red decoration. Preserve the verified typography sizes.
- User confirms G-MORDA accepted at KES 2026 (KES, distinct from KSE 2025) and a Research Assistant role at VinUni. Do not invent paper URLs, RA dates, lab, supervisor, or duties.

- Publications use plain three-line entries (title, authors, abbreviated venue), without topic subheadings for this small list. Underline only the owner's author-name variants (Thai Nguyen, Thanh Thai Nguyen, Thanh-Thai Nguyen); do not bold them. Keep publication body 18px desktop / 16px mobile; titles now use normal weight and body size per the latest request.
- Latest LinkedIn content pasted by the user is authoritative for VISHC RA (May 2026-present, remote), HCMUS undergraduate research (May 2025-May 2026, part-time, advisor Dr. Thanh Le), education dates and GPA 9.06/10 (3.81/4), and detailed award dates/issuers. Do not publish the private LinkedIn edit links or skill-association links.
- Select four representative projects: Vector Database Benchmarking, FoodieVQA, DeepShark, historical Sino-Nom/Chinese OCR alignment. Omit Skills lists.
- Languages: Vietnamese native; English professional working proficiency, TOEIC 830; Chinese currently learning. Add a concise Beyond Research section near the end for piano and Chinese learning; longer personal writing belongs in Blog & Notes, without new category buttons.

- Latest placement: Blog & Notes has exactly one entry button on the profile, at the far right of the header, opening a new tab. Remove the blog sidebar and repeated in-body blog links. Remove the footer entirely (copyright, tagline, and blog link); leave the bottom clear. Use a two-column profile with identity and academic content.

- Navigation uses one sliding red indicator shared by hover and active states, never double underlines. Button hover/press transitions should be subtle and smooth; section clicks scroll smoothly, respecting reduced-motion preferences.

- Identity sidebar follows the supplied Yankai Lin screenshot: bold name, neutral charcoal/theme text, static role description, compact vertical icon links. Use confirmed contact destinations only; do not fabricate Google Scholar or ORCID profiles.

- 2026-09-26: Every publication shows a thumbnail on the left (reference: https://vhvkhoa.github.io/), with an abbreviated venue badge, a small topic label, and link pills only for confirmed URLs. Thumbnails are theme-aware inline SVGs in `src/PaperArt.jsx` that summarise each paper's method; a real figure can replace one via `image` in `content.js`. Selected Projects carry a small duotone icon tile. Keep decoration purposeful and clean (Apple-like restraint).

- 2026-09-26 (supersedes "dark remains the first-visit default"): the owner's GitHub account is `Banhmikepthit0105` (site: Banhmikepthit0105.github.io), not SPyofgame. Colors follow https://linyankai.github.io/: light/white is the default theme; the particle canvas runs only in dark mode. Paper titles are bold 1.1em #377d98; venues are plain (not italic). Work Experience and Education use Yankai's CV row format (date column + details). G-MORDA uses its real architecture figure from the KES 2026 paper (`public/assets/papers/g-morda.png`); projects link to their confirmed public GitHub repos.

- 2026-09-26 (c): No long dashes (— or –) in visible copy; date ranges use MM/YYYY with " - " (e.g. 05/2026 - Present). Awards show the title on the left and an MM/YYYY date at the right (no brackets). Odon Vallet shows two rounds with separate captions: University (2026) and High school (08/2022). No red highlight on routine news. "VinUni-Illinois Smart Health Center" never breaks across lines (`.nowrap`). Sidebar is wider (270px) and shows hometown Cao Lanh, Dong Thap. Paper/project titles are the only links (no Code/PDF pills). RA at VISHC: remote, PI Kok-Seng Wong, LoRA adaptation for VLA models and robot learning. Private tutoring, chemistry mentoring, FoodieVQA, DeepShark and Beyond Research were removed at the owner's request. Projects are cards with real images: VectorDBBench diagram, VCS Arena Analysis Tableau dashboard (owner's Tableau Public LoL-Dashboard), Sino-Nom OCR page with detected-line boxes.

- 2026-09-30: Awards use less decoration: no filled gold boxes, a small gold dot marks Odon Vallet and Dean’s List, and the issuer line is smaller and fainter than the description. Odon Vallet rounds are plain indented rows. News has no links. RA supervisor is written "Prof. Kok-Seng Wong". New paper: Entity-Constrained CBCT Retrieval for Low-Resource Dental Record Completion, MICCAI 2026 Workshop (ODIN), accepted; do not emphasize its challenge first place; author list not yet supplied. Blog & Notes posts are Markdown files in `content/posts/` edited through Pages CMS (`.pages.yml`), loaded by `src/posts.js`.

- 2026-09-30 (b): Venue text is "MICCAIW 2026 (ODIN Workshop)", badge "MICCAIW 2026" (never "MICCAI-W"); the CBCT paper shows the distinction "First Place, MICCAI STSR Challenge" and uses the owner-supplied figure `public/assets/papers/cbct-retrieval.png`. Venues omit "Accepted". Odon Vallet and Dean’s List titles alone are highlighted with the gold left bar and a soft yellow background.

- 2026-10-03: Blog & Notes supports Vietnamese, English and Simplified Chinese, one language at a time, chosen with a VI · EN · 中文 segmented switch (remembered per visitor, `?lang=`). Each translation is a separate file sharing `key`; interface copy is translated too.

- 2026-12-23 (supersedes abbreviated venue text): the venue line follows https://lpy.pxsec.cn/#publications: the full conference name on its own line, then a separate row of small tags below it. No tag for the conference abbreviation, because the red thumbnail badge already shows it. Tags: Findings or Workshop (violet), Oral (blue), CORE and CCF ranks together as one undivided box, "CORE A · CCF B", in a single color set by the CORE rank; CCF is only a reference (A soft red, B clearly yellow, never orange or reddish, C green; solid crimson is reserved for A*). No footnotes or source note. Thumbnail badges stay ("AAMAS 2027 Findings", "MICCAIW 2026"). Take ranks only from portal.core.edu.au and ccf.org.cn; show none for an unlisted conference (KSE).

- 2026-12-23 (b): Full conference names use Source Serif 4 italic (self-hosted in `public/assets/fonts/`) in a softer gray, supersedes "venues are plain (not italic)". Only this line uses the serif.
- 2026-12-23 (c): News dates use MM/YYYY, newest first. Education comes before Awards. The owner wants Awards kept in full (do not group or trim the high-school awards).
- 2026-12-31: The owner was RA at VISHC 05/2026 - 11/2026 and has been RA at the Center for Environmental Intelligence (CEI), VinUniversity since 11/2026. Both roles are with Prof. Kok-Seng Wong. About and the sidebar say only "Research Assistant at VinUni"; center names belong in Work Experience, inside one Research Assistant entry (05/2026 - Present) that lists VISHC and CEI as bullets. Do not invent the CEI topic or arrangement.
