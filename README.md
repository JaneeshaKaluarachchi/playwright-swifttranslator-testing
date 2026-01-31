# SwiftTranslator — Playwright Test Suite

This repository contains Playwright end-to-end tests for the SwiftTranslator project.

## Contents
- `tests/` — Playwright test files (e.g. `transliteration.spec.ts`).
- `playwright.config.ts` — Playwright configuration.
- `generate_excel.js` / `generate_excel.ts` — helper scripts for exporting results.
- `playwright-report/` — generated HTML reports (example output included).
- `test-results/` — saved test artifacts.

## Prerequisites
- Node.js 16+ (recommended). Install from https://nodejs.org/
- Git (to clone/push the repository).

## Install
1. Clone the repository (or ensure this project folder is present).
2. Install Node dependencies:

```bash
npm ci
```

3. Install Playwright browsers (required once):

```bash
npx playwright install
```

If you don't have `npx` available from your environment, use the Node.js-provided `npx` packaged with modern Node versions.

## Run tests

- Run the full test suite:

```bash
npx playwright test
```

- Run tests in headed mode (see browser windows):

```bash
npx playwright test --headed
```

- Run a single test file:

```bash
npx playwright test tests/transliteration.spec.ts
```

- Run with the Playwright debugger UI:

```bash
npx playwright test --debug
```

## View HTML Report

After a run, open the Playwright HTML report:

```bash
npx playwright show-report
```

There is already an example report in the repository at `playwright-report/index.html`.

## Helper scripts

- To run the provided `generate_excel.js` helper (uses Node):

```bash
node tests/generate_excel.js
```

If you prefer TypeScript directly, you can run the `.ts` variant via `ts-node` (requires installing `ts-node` and `typescript`).

## CI / GitHub Actions (suggestion)

Add a workflow step that installs dependencies, installs Playwright browsers, and runs `npx playwright test`. Example snippet:

```yaml
- name: Install & Test
  run: |
    npm ci
    npx playwright install --with-deps
    npx playwright test
```

## Making the repository public (for marking)

This assignment requires the Git repository to be publicly accessible. Create a public GitHub repository and push this project there. After creating the repo, paste the repository URL into the file named `GIT_REPO_LINK.txt` at the project root.

Example push commands after creating an empty GitHub repo `https://github.com/<your-username>/<repo>.git`:

```bash
git remote add origin https://github.com/<your-username>/<repo>.git
git branch -M main
git push -u origin main
```

Then update `GIT_REPO_LINK.txt` with the final public URL so graders can access it.

## Troubleshooting
- If tests fail locally, run a single test with `--debug` to inspect the browser and logs.
- If Playwright reports missing browsers, rerun `npx playwright install`.

## Files I added for this assignment
- The repository root now includes a placeholder file named `GIT_REPO_LINK.txt`. Replace the placeholder content with your public repo URL.

---
If you want, I can push these two files to a new public GitHub repository for you (you'll need to provide credentials or create the repo and give me the URL to push). Otherwise, replace the placeholder in `GIT_REPO_LINK.txt` with your repo URL after making the repo public.
