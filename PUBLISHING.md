# Publishing (done by the owner, never by an agent)

Everything below sends something off this computer, so each step is run by a person who is signed in.
Agents prepare and check; they never run these commands and never handle tokens.

## 1. Code Connect → Figma Dev Mode
**Needs:** a Figma **Organization or Enterprise** plan. On Professional, Figma refuses the publish.
Your components must also be published to a team library.

1. Check the files offline (safe, uploads nothing):
   ```bash
   npm run figma:parse
   ```
2. In Figma, create a personal access token with the **Code Connect: write** and **File content: read** scopes
   (Settings → Security → Personal access tokens). Keep it to yourself.
3. Publish, typing the token only into your own terminal:
   ```bash
   FIGMA_ACCESS_TOKEN=<your token> npx figma connect publish
   ```
4. To remove everything again: `FIGMA_ACCESS_TOKEN=<your token> npx figma connect unpublish`

What gets published: one `*.figma.ts` template per component (`src/components/**`), as configured in `figma.config.json`.

## 2. npm package
1. Build and check the package contents (safe, uploads nothing):
   ```bash
   npm run build
   npm pack --dry-run
   ```
2. Decide where it lives:
   - **Private npm** (needs a paid npm org named `criteria`): keep the name, then add `"publishConfig": { "access": "restricted" }`.
   - **GitHub Packages**: add `"publishConfig": { "registry": "https://npm.pkg.github.com" }`.
3. Remove `"private": true` from `package.json` (it blocks publishing by design), and bump `"version"`.
4. Sign in and publish:
   ```bash
   npm login
   npm publish
   ```

## 3. GitHub
The repo is private. Push with `git push`. Sign-in is handled by your own GitHub CLI or credentials.
