# ARC ATLAS VITAE

[Website](https://www.arcatlasvitae.org/)

An independent project exploring knowledge structures, relationships and human experience through classification, visualization and interactive experiments. The website also presents experiments and ongoing creative work in the LAB.

## Main entry points

- `index.html` — main entry and ARC experience.
- `lab/index.html` — LAB.
- `research.html` — ARC research and methodology.
- `academic.html` — ARC academic learning and research pathways (draft).
- `cognitive-science.html` — SEEM cognitive science overview.
- `preview.html` — perception experiments.
- `imagine-preview.html` — color experiments.
- `future.html` — future scenarios and models.
- `essays.html` — public writings.
- `taxonomy.json` — taxonomy data.

## Source map and maintenance

| Area | Active source |
| --- | --- |
| ARC entry and experience | `index.html`, `arc-unified.js`, `assets/css/learning/entry.css` |
| Learning entrances and design sketches | `learning-sketch.html` |
| Critical inquiry and first principles | `civic-thinking.html`, `foundations-learning.html`, `assets/css/learning/inquiry.css` |
| Subject learning | `math-learning.html`, `hanja-learning.html`, `finance-learning.html` |
| Full classification map | `classification-map.html`, `arc-standards-data.js` |
| Learning page styles | `assets/css/learning/base.css`, `components.css`, `overview.css` and the page-specific styles in the same directory |
| LAB entry | `lab/index.html` |
| Shared visual conventions | `lab-design.css` |
| SEEM overview | `cognitive-science.html`, `cognitive-science.css`, `cognitive-science.js` |
| White-paper project introductions | `paper-intro.css` (SEEM and Imagine only) |
| Illusion experience | `preview.html`, `seem-guide.html`, `vision-science.html` |
| Perception map | `perception-science.html` (markup), `perception-science.css` (presentation), `perception-science.js` (data and interaction) |
| Color exploration | `imagine-preview.html`, `color-science.html` |
| Future models | `future.html` |
| Writing | `essays.html`, `essay-admin.html`, `essay-common.js`, `essay-public.js`, `essay-admin.js`, `essay-style.css` |
| Research and data | `research.html`, `taxonomy.json`, `concepts.json` |
| Academic pathways | `academic.html`, `academic.css`, `academic.js`, `academic-data.json` |
| Knowledge navigator | `knowledge.html`, `knowledge.js`, `knowledge.css`, `knowledge-entries.json` |

Historical-looking root files (such as `ARC_20261209.html`, `index 2.html`, `index-.html`, `index-14.html`, `index-2.html` and `imagine-test.html`) remain in place until internal references and external entry points are verified. This is an inventory, not a declaration that these files are unused. Dated `entry-preview-*.html` files are also candidates for a future archive review; do not delete until internal dependencies and published routes have been checked. The latest learning stylesheet extraction removes duplicated inline styles without removing existing public routes.

Maintenance workflow: show design previews for approval before changing visual behavior; keep source-only refactoring separate from design changes; preserve existing assets and entry URLs; check source integrity, automated checks and deployment separately from browser verification. Do not consolidate CSS or JavaScript merely on the basis of similar selectors or function names.

## Development and limitations

The project is evolving. Draft classifications, prototypes and proposed models are not validated clinical evidence or clinical decision support. Existing legacy HTML files are retained pending a dependency and deployment review. Public writing can use bundled fallback content; remote administration requires a configured backend and verified access controls.

Preserve established typography, layout, colors, copy, animations and interaction behavior during maintenance. Check links and existing functionality before replacing live files.

## Historical version note (preserved)

AAV V8 / 2026-12-02
Open index.html for Genesis; research.html for direct browse.
1262 prior navigation nodes retained, 152 added, 1414 total. 18 NPI navigation categories. All draft, not validated clinical ontology or evidence.
Existing workspace and catalog retained as legacy views (older counts); taxonomy.json is current. No literature downloads or new clinical evidence claims.
Original npi.html is not included; preserve it if deploying. No live deployment performed.

0.8.1: Philosophy, Symbols and Methods are now embedded in research.html; taxonomy data unchanged. Use index.html for full site.
