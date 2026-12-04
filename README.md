# Maine Court Rules

The source for [mainecourtrules.org](https://mainecourtrules.org) — an unofficial,
readable republication of four Maine rule sets: Civil Procedure, Criminal
Procedure, Appellate Procedure, and Evidence.

The site is a static SvelteKit build with no database and no server-side
rendering. Rule text lives in the repository as markup, which is what makes it
diffable: every correction to a rule is a reviewable change with a date attached.

Not affiliated with the State of Maine Judicial Branch. See [NOTICE.md](./NOTICE.md)
for licensing, and the [changelog](https://mainecourtrules.org/changelog/) for the
content-audit history.

## Local setup

1. **Install Node.js 22.16.0.**

   Pinned in `.nvmrc`. Cloudflare Pages reads that file, so this is the version
   that builds the deployed site — the build image's own default Node version
   does not come into it. Using a different major version locally is the main
   source of "works on my machine" build differences. With
   [nvm](https://github.com/nvm-sh/nvm):

   ```bash
   nvm install && nvm use
   ```

2. **Enable pnpm 10.11.1 via Corepack.**

   Pinned in `package.json` as `"packageManager": "pnpm@10.11.1"`, which is the
   field Corepack reads. Corepack ships with Node, so nothing to install
   globally:

   ```bash
   corepack enable && corepack prepare pnpm@10.11.1 --activate
   ```

   `package.json` also declares `engines`, and `.npmrc` sets
   `engine-strict=true`, so a version mismatch fails `pnpm install` instead of
   producing a subtly different build. Node is bounded below at 22.16.0. pnpm is
   bounded to the 10.x line, because pnpm 11 dropped support for the
   `pnpm.onlyBuiltDependencies` field this project uses to let esbuild run its
   install script: under pnpm 11 that field is ignored, the script never runs,
   and the missing binary surfaces much later as a `vite build` failure.

3. **Clone and install.**

   ```bash
   git clone https://github.com/jrobinsonjresq/MaineCourtRules.git
   ```

   ```bash
   cd MaineCourtRules && pnpm install
   ```

4. **Start the dev server.**

   ```bash
   pnpm dev
   ```

   Search (Pagefind) will 404 under `pnpm dev` — its index is only generated
   against the final static build. See [Testing search locally](#testing-search-locally).

Other scripts: `pnpm build` (static build plus Pagefind index), `pnpm check`
(svelte-check), `pnpm lint` (prettier + eslint), `pnpm format` (prettier --write).

## Content structure

All rule content lives in `src/routes`, one folder per procedure plus the
site's own pages:

```
src/routes
├── +layout.svelte        header, footer, search, loading state
├── +layout.ts
├── +page.svelte          home
├── +error.svelte         404 and other errors
├── changelog/            content-audit history
├── privacy/
├── sitemap.xml/          +server.ts, generated at build time
├── civil-procedure/
├── criminal-procedure/
├── appellate-procedure/
└── evidence/
```

Each procedure folder has the same shape:

```
evidence/
├── +page.svelte          contents page — a thin ProcedureLanding wrapper
├── data.ts               table of contents + LASTMOD_EVIDENCE
└── (rule)/
    ├── +layout.svelte    a thin RuleLayout wrapper
    ├── rule-101/
    │   └── +page.svelte  the rule's text
    ├── rule-102/
    │   └── +page.svelte
    └── …
```

- **`+page.svelte`** is the procedure's contents page, a thin wrapper around the
  shared `$lib/components/ProcedureLanding.svelte`.

- **`data.ts`** holds that procedure's table of contents, typed as
  `PROCEDURE_TYPE[]`, and exports a `LASTMOD_<PROCEDURE>` date:

  ```ts
  import type { PROCEDURE_TYPE } from '../../types';

  /** Date the bulk of this procedure's rule text was last published.
   *  Individual rules override it with their own `lastmod`. */
  export const LASTMOD_EVIDENCE = '2025-05-12';

  export const DATA_EVIDENCE: PROCEDURE_TYPE[] = [
  	{
  		id: 'ARTICLE I',
  		name: 'GENERAL PROVISIONS',
  		rules: [
  			{ slug: 'rule-101', id: 'RULE 101', name: 'APPLICABILITY; DEFINITIONS; TITLE' },
  			{ slug: 'rule-102', id: 'RULE 102', name: 'PURPOSE' }
  		]
  	}
  ];
  ```

  A rule whose text changed on its own date carries a `lastmod` of its own,
  which overrides the procedure-level constant for that rule in the sitemap:

  ```ts
  { slug: 'rule-412', lastmod: '2026-03-31', id: 'RULE 412', name: '…' }
  ```

- **`(rule)/+layout.svelte`** is a thin wrapper passing this procedure's title,
  slug and data into the shared `$lib/components/RuleLayout.svelte` (breadcrumb,
  sidebar TOC, mobile TOC, font settings). All four procedures share that one
  component, so editing `RuleLayout.svelte` changes layout behavior for every
  procedure at once.

- **`(rule)/rule-*/+page.svelte`** holds one rule's text. To edit a rule, edit
  that file. They are plain markup:

  ```svelte
  <script>
  	import Seo from '$lib/components/SEO.svelte';
  	import { fade } from 'svelte/transition';

  	const title = 'RULE 102. PURPOSE';
  </script>

  <Seo {title} />

  <div id="content-main" in:fade>
  	<h1 class="title">{title}</h1>
  	<div class="body">
  		<p>These rules should be construed so as to administer every proceeding fairly…</p>
  	</div>
  </div>
  ```

### The Evidence contents page is a special case

`ProcedureLanding` takes an optional `sourceNote` prop, rendered beneath the
usual review note in smaller type. Only Evidence passes it. The State has not
reissued its combined Rules of Evidence since June 29, 2018, so that page's
currency dates are built from the individual amendment orders rather than copied
from a State cover page, and the note says so. The other three pass nothing and
the markup is omitted entirely.

## Adding rules and procedures

### A new rule in an existing procedure

1. Create a folder named for the rule in that procedure's `(rule)` directory
   (for example `rule-5b`).
2. Add a `+page.svelte` inside it with the rule's text.
3. Add the rule to the procedure's `data.ts` so it appears in the table of contents.

### A new procedure

1. Create a folder in `src/routes` named with the procedure's slug (for example
   `bankruptcy`).

2. Add `data.ts` — the table of contents, typed as `PROCEDURE_TYPE[]`, exporting a
   `LASTMOD_<PROCEDURE>` constant (an ISO `yyyy-mm-dd` date covering the bulk of
   its rule text).

3. Add `+page.svelte`, a thin wrapper:

   ```svelte
   <script lang="ts">
   	import ProcedureLanding from '$lib/components/ProcedureLanding.svelte';
   	import { DATA_BANKRUPTCY } from './data';
   </script>

   <ProcedureLanding
   	title="Maine Rules of Bankruptcy"
   	slug="/bankruptcy"
   	data={DATA_BANKRUPTCY}
   	reviewedNote={['Last reviewed and edited <date>', 'Includes amendments effective <date>']}
   />
   ```

4. Add `(rule)/+layout.svelte`, another thin wrapper:

   ```svelte
   <script lang="ts">
   	import RuleLayout from '$lib/components/RuleLayout.svelte';
   	import { DATA_BANKRUPTCY } from '../data';
   	import type { LayoutProps } from './$types';

   	const { children }: LayoutProps = $props();
   </script>

   <RuleLayout title="BANKRUPTCY" slug="/bankruptcy" data={DATA_BANKRUPTCY}>
   	{@render children()}
   </RuleLayout>
   ```

5. Add one `(rule)/rule-*/+page.svelte` per rule, as in any existing procedure.

6. Register the procedure in the sitemap: add its `{ slug, data, lastmod }` to the
   `PROCEDURES` list in `src/routes/sitemap.xml/+server.ts`.

   This step is manual and easy to forget — a new procedure will silently stay out
   of the sitemap without it.

## Testing search locally

Search is powered by [Pagefind](https://pagefind.app), which indexes the final
static build. It does not run under `pnpm dev` or `pnpm preview`, since neither
serves the `build/` folder that Pagefind writes its index into. To test it:

```bash
pnpm preview:static
```

That builds the site, generates the Pagefind index, and serves the real static
output (via [`serve`](https://github.com/vercel/serve)) so `/pagefind/*` resolves.

## Sitemap and robots.txt

`sitemap.xml` is generated at build time by `src/routes/sitemap.xml/+server.ts`.
Rule entries come from the same `data.ts` files that drive the tables of contents,
so those stay in sync by themselves. The entries for the home, changelog and
privacy pages use hand-maintained constants at the top of that file, which need
updating when those pages change materially. `static/robots.txt` points crawlers
at the sitemap.

## Analytics

`functions/_middleware.js` is a Cloudflare Pages Function that records which
_networks_ read these rules. Per request it stores the visiting network's ASN and
registered organization name, the country, region and city Cloudflare reports,
the path requested, and whether Cloudflare identifies the client as a verified
bot. It deliberately never records the client IP address or user agent, and it
writes to Workers Analytics Engine through the `SITE_ANALYTICS` binding. With no
binding configured (local `pnpm dev`, or a deploy before the binding exists) it
does nothing. The [privacy page](https://mainecourtrules.org/privacy/) describes
this to readers.

## Contributing

Corrections to rule text are the most valuable contributions, and they are held
to a specific standard: **a content change must cite the Maine Judicial Branch
source that supports it** — the promulgation order, or the official publication
and its date. "This reads better" is not a correction.

A change that fixes real rule text should also:

- add an entry to `src/lib/changelog.ts`, newest first, and bump
  `LASTMOD_CHANGELOG` in `src/routes/sitemap.xml/+server.ts`;
- give the affected rule its own `lastmod` in that procedure's `data.ts`, or
  update the existing one — the procedure-level `LASTMOD_*` constants are
  fallbacks for rules that carry no date of their own, and generally stay put;
- update that procedure's `reviewedNote` if the change moves what the page is
  current through.

One practical warning for anyone checking rule text against the State's own
amendment orders: those orders are published as redlines, and `pdftotext` and
similar extractors render struck-through words as ordinary text. Extracted text
can silently fuse deleted and inserted language into a sentence that appears in
neither the old rule nor the new one. Read the orders as rendered pages.

Code changes are welcome on the same terms as any project.

The flow:

1. Fork the repository and create a branch.
2. Make your change, then run `pnpm lint` and `pnpm check`.
3. Open a pull request describing what changed and, for content, citing the source.

`main` deploys to production on merge, so it takes pull requests rather than
direct pushes.

## License

The code, styles, configuration, documentation, and the site's own editorial
prose are licensed under the **GNU Affero General Public License, version 3 or
later** — see [LICENSE](./LICENSE). If you deploy a modified version for others
to use over a network, AGPL section 13 requires you to offer those users your
modified source.

Three things fall outside that license:

- **The rule text itself** is an edict of a state government. No copyright is
  claimed in it and nothing here restricts its use.
- **The JREsq marks and logo files** are reserved, all rights retained, and a
  fork may not present itself as maintained or endorsed by John Robinson or his
  firm.
- **The icon glyphs** come from third-party sets — Material Symbols, Remix Icon,
  MingCute and Carbon under Apache-2.0, Eva Icons and Ionicons under MIT, and
  Lucide under ISC. Their notices are reproduced in `NOTICE.md`, and a copy of
  the Apache-2.0 text is in [`LICENSES/Apache-2.0.txt`](./LICENSES/Apache-2.0.txt).

[NOTICE.md](./NOTICE.md) sets out all three carve-outs precisely, file by file.
Read it before relying on this repository's licensing.
