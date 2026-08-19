# ⚖️ Maine Court Rules

## 🛠️ Developer Guide

### 🔧 Local Setup

Follow these steps to get the project running locally:

1. **Install Node.js**  
   Recommended versions: **LTS**, or **18.18.0** / **22.11.0**  
   Check your version:

   ```bash
   node --version
   ```

2. **Verify npm installation**

   ```bash
   npm --version
   ```

3. **Install `pnpm` globally** (if not already installed):

   ```bash
   npm install -g pnpm
   ```

4. **Clone the repository:**

   ```bash
   git clone https://github.com/jrobinsonjresq/MaineCourtRules.git
   cd MaineCourtRules
   ```

5. **Install project dependencies:**

   ```bash
   pnpm install
   ```

6. **Start the development server:**

   ```bash
   pnpm dev
   ```

   Note: search (Pagefind) will 404 under `pnpm dev` — its index is only generated
   against the final static build. See [Testing search locally](#-testing-search-locally)
   below.

7. **Make your changes** to content or code.

8. **Stage your changes:**

   ```bash
   git add .
   ```

9. **Commit your changes:**

   ```bash
   git commit -m "Describe your change"
   ```

10. **Push to GitHub:**

    ```bash
    git push origin main
    ```

11. ✅ **Deployment** will automatically be triggered via **GitHub CI/CD → Cloudflare Pages**.

---

### 📂 Content Structure

All rule content is organized inside the `src/routes` folder.

![Content Structure](./docs/assets/content-structure.png)

---

### 🧭 How It Works

1. Each **procedure** (e.g., Civil Procedure, Criminal Procedure) is placed in a folder named using a slug, such as `civil-procedure`.

2. Inside each procedure folder:

   - `+page.svelte`: The **landing page** for the procedure  
     ![Procedure Page](./docs/assets/procedure-page.png)

   - `data.ts`: Contains the **Table of Contents (ToC)** for that procedure  
     ![ToC Preview](./docs/assets/toc-page.png)  
     ![ToC Code](./docs/assets/toc-code.png)

   - `(rule)/`: A folder for all **individual rule pages**  
     ![Rules Folder](./docs/assets/rules.png)

3. Inside the `(rule)` folder:

   - `+layout.svelte`: A thin wrapper that passes this procedure's title/slug/data into
     the shared `$lib/components/RuleLayout.svelte` component (breadcrumb, sidebar TOC,
     mobile TOC, font settings). All four procedures share this one component — edit
     `RuleLayout.svelte` to change layout behavior for every procedure at once.  
     ![Layout Preview](./docs/assets/rule-layout.png)  
     ![Layout Code](./docs/assets/rule-layout-code.png)

   - Each **rule** is a subfolder (e.g., `rule-1a`, `rule-2b`) containing:
     - `+page.svelte`: The actual rule content  
       ![Rule Page](./docs/assets/rule-page.png)
     - ✏️ To **edit** a rule, open and modify its `+page.svelte` file  
       ![Rule Code](./docs/assets/rule-code.png)

The procedure landing page (`+page.svelte` at the procedure root) is likewise a thin
wrapper around the shared `$lib/components/ProcedureLanding.svelte` component.

---

### ➕ Adding New Rules or Procedures

#### ✅ Adding a New Procedure

1. Create a new folder in `routes` (e.g., `bankruptcy`)
2. Add:

   - `data.ts`: Table of Contents for that procedure (array of chapters/rules, typed as `PROCEDURE_TYPE[]`)
   - `+page.svelte`: Landing page for the new procedure — a thin wrapper, e.g.:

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

   - `(rule)/+layout.svelte`: Another thin wrapper, e.g.:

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

   - `(rule)/rule-*/+page.svelte`: One subfolder per rule, same as any existing procedure

3. Export a `LASTMOD_<PROCEDURE>` constant from the new `data.ts` (an ISO `yyyy-mm-dd`
   date covering the bulk of its rule text), then add the procedure's
   `{ slug, data, lastmod }` to the `PROCEDURES` list in
   `src/routes/sitemap.xml/+server.ts` so its pages are included in the sitemap.
   Individual rules override the default with their own optional `lastmod` field

#### ✅ Adding a New Rule to an Existing Procedure

1. Navigate to the target procedure’s `(rule)` folder
2. Create a new folder named after the rule (e.g., `rule-5b`)
3. Add a `+page.svelte` file inside it with the rule’s content
4. Update the corresponding `data.ts` file to include the new rule in the Table of Contents

---

### 🔎 Testing search locally

Search is powered by [Pagefind](https://pagefind.app), which indexes the final static
build — it does not run under `pnpm dev` or `pnpm preview`, since neither serves the
`build/` folder that Pagefind writes its index into. To test search locally:

```bash
pnpm preview:static
```

This builds the site, generates the Pagefind index, and serves the real static output
(via [`serve`](https://github.com/vercel/serve)) so `/pagefind/*` resolves correctly.

---

### 🗺️ Sitemap & robots.txt

`sitemap.xml` is generated at build time (`src/routes/sitemap.xml/+server.ts`) from the
same `data.ts` files that drive the Tables of Contents, so it stays in sync automatically.
`static/robots.txt` points crawlers at it. If you add a new procedure, remember step 3
above — the sitemap route needs to know about it explicitly.
