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

   Pinned in `.nvmrc` to match the Cloudflare Pages v3 build image, which is what
   actually builds the deployed site. Using a different major version locally is
   the main source of "works on my machine" build differences. With
   [nvm](https://github.com/nvm-sh/nvm):

   ```bash
   nvm install && nvm use
   ```

2. **Enable pnpm 10.11.1 via Corepack.**

   Also matching the v3 build image. Corepack ships with Node, so nothing to
   install globally:

   ```bash
   corepack enable && corepack prepare pnpm@10.11.1 --activate
   ```

   Note: pnpm 11 dropped support for the `pnpm.onlyBuiltDependencies` field in
   `package.json` that this project relies on, so do not use it until that config
   is migrated.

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

Other scripts: `pnpm check` (svelte-check), `pnpm lint` (prettier + eslint),
`pnpm format` (prettier --write).

## Content structure

All rule content lives in `src/routes`.

![Content structure](./docs/assets/content-structure.png)

Each **procedure** (Civil Procedure, Criminal Procedure, and so on) is a folder
named with a slug, such as `civil-procedure`. Inside it:

- `+page.svelte` — the procedure's landing page. A thin wrapper around the shared
  `$lib/components/ProcedureLanding.svelte`.

  ![Procedure page](./docs/assets/procedure-page.png)

- `data.ts` — the table of contents for that procedure, typed as `PROCEDURE_TYPE[]`,
  plus an exported `LASTMOD_<PROCEDURE>` date.

  ![Table of contents](./docs/assets/toc-page.png)

  ![Table of contents source](./docs/assets/toc-code.png)

- `(rule)/` — a folder holding every individual rule page.

  ![Rules folder](./docs/assets/rules.png)

Inside `(rule)/`:

- `+layout.svelte` — a thin wrapper passing this procedure's title, slug, and data
  into the shared `$lib/components/RuleLayout.svelte` (breadcrumb, sidebar TOC,
  mobile TOC, font settings). All four procedures share that one component, so
  editing `RuleLayout.svelte` changes layout behavior for every procedure at once.

  ![Rule layout](./docs/assets/rule-layout.png)

- One subfolder per rule (`rule-1a`, `rule-2b`, …), each containing a
  `+page.svelte` with the rule's text. To edit a rule, edit that file.

  ![Rule page](./docs/assets/rule-page.png)

  ![Rule source](./docs/assets/rule-code.png)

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
   `PROCEDURES` list in `src/routes/sitemap.xml/+server.ts`. Individual rules can
   override the default with their own optional `lastmod` field.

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

`sitemap.xml` is generated at build time by `src/routes/sitemap.xml/+server.ts`
from the same `data.ts` files that drive the tables of contents, so it stays in
sync automatically. `static/robots.txt` points crawlers at it.

## Analytics

`functions/_middleware.js` is a Cloudflare Pages Function that records which
_networks_ read these rules — the visiting network's ASN and registered
organization name, plus coarse geography and the path requested. It deliberately
never records the client IP address or user agent, and it writes to Workers
Analytics Engine through the `SITE_ANALYTICS` binding. With no binding configured
(local `pnpm dev`, or a deploy before the binding exists) it does nothing. The
[privacy page](https://mainecourtrules.org/privacy/) states the same thing to
readers.

## Contributing

Corrections to rule text are the most valuable contributions, and they are held
to a specific standard: **a content change must cite the Maine Judicial Branch
source that supports it** — the promulgation order, or the official publication
and its date. "This reads better" is not a correction. A change that fixes real
rule text should also add an entry to `src/lib/changelog.ts`, newest first, and
may need the procedure's `reviewedNote` and `LASTMOD_*` date updated to match.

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

Two things fall outside that license:

- **The rule text itself** is an edict of a state government. No copyright is
  claimed in it and nothing here restricts its use.
- **The JREsq marks and logo files** are reserved, all rights retained, and a
  fork may not present itself as maintained or endorsed by John Robinson or his
  firm.

[NOTICE.md](./NOTICE.md) sets out both carve-outs precisely, along with an
unresolved question about the provenance of the icon glyphs. Read it before
relying on this repository's licensing.
