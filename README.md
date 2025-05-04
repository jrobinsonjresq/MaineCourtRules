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

   - `+layout.svelte`: Shared layout for all rules under this procedure  
     ![Layout Preview](./docs/assets/rule-layout.png)  
     ![Layout Code](./docs/assets/rule-layout-code.png)

   - Each **rule** is a subfolder (e.g., `rule-1a`, `rule-2b`) containing:
     - `+page.svelte`: The actual rule content  
       ![Rule Page](./docs/assets/rule-page.png)
     - ✏️ To **edit** a rule, open and modify its `+page.svelte` file  
       ![Rule Code](./docs/assets/rule-code.png)

---

### ➕ Adding New Rules or Procedures

#### ✅ Adding a New Procedure

1. Create a new folder in `routes` (e.g., `bankruptcy`)
2. Add:
   - `+page.svelte`: Landing page for the new procedure
   - `data.ts`: Table of Contents for that procedure
   - `(rule)/`: Folder for the rule content
     - Copy `+layout.svelte` from another procedure (e.g., `civil-procedure/(rule)/+layout.svelte`)
     - Update its internal references (slug, table of contents import, etc.) to reflect the new procedure

#### ✅ Adding a New Rule to an Existing Procedure

1. Navigate to the target procedure’s `(rule)` folder
2. Create a new folder named after the rule (e.g., `rule-5b`)
3. Add a `+page.svelte` file inside it with the rule’s content
4. Update the corresponding `data.ts` file to include the new rule in the Table of Contents
