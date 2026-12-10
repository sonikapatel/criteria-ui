// Generates components.manifest.json: one entry per component, for agents.
// Sources: component JSDoc (@figma URL), TypeScript prop types, Figma docs (docs/figma/*.json), stories.
import ts from "typescript";
import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";

const root = new URL("../", import.meta.url).pathname;
const docs = { ...JSON.parse(readFileSync(root + "docs/figma/docs-a.json", "utf8")), ...JSON.parse(readFileSync(root + "docs/figma/docs-b.json", "utf8")) };
const dirs = readdirSync(root + "src/components", { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort();
const files = dirs.map((d) => `${root}src/components/${d}/${d}.tsx`).filter(existsSync);
const program = ts.createProgram(files, { jsx: ts.JsxEmit.ReactJSX, strict: true, baseUrl: root, paths: { "@/*": ["src/*"] }, moduleResolution: ts.ModuleResolutionKind.Bundler, module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 });
const checker = program.getTypeChecker();

const components = [];
for (const dir of dirs) {
  const file = `${root}src/components/${dir}/${dir}.tsx`;
  const sf = program.getSourceFile(file);
  if (!sf) continue;
  const mod = checker.getSymbolAtLocation(sf);
  for (const sym of checker.getExportsOfModule(mod)) {
    const decl = sym.valueDeclaration;
    const jsdoc = ts.displayPartsToString(sym.getDocumentationComment(checker));
    const figmaTag = sym.getJsDocTags().find((t) => t.name === "figma");
    if (!decl || !figmaTag) continue; // only documented components
    const url = ts.displayPartsToString(figmaTag.text).trim();
    const nodeId = (url.match(/node-id=([\d-]+)/) || [])[1]?.replace("-", ":");
    const type = checker.getTypeOfSymbolAtLocation(sym, decl);
    const sig = type.getCallSignatures()[0];
    const propsType = sig && sig.parameters[0] ? checker.getTypeOfSymbolAtLocation(sig.parameters[0], decl) : undefined;
    const props = {};
    for (const p of propsType ? propsType.getProperties() : []) {
      const pd = p.valueDeclaration || p.declarations?.[0];
      if (!pd || pd.getSourceFile().fileName.includes("node_modules")) continue; // skip inherited DOM props
      props[p.name] = {
        type: checker.typeToString(checker.getTypeOfSymbolAtLocation(p, pd)).replace(/ \| undefined$/, ""),
        required: !(p.flags & ts.SymbolFlags.Optional),
        description: ts.displayPartsToString(p.getDocumentationComment(checker)) || undefined,
      };
    }
    const d = docs[nodeId] || {};
    const stories = existsSync(`${root}src/components/${dir}/${dir}.stories.tsx`) ? (readFileSync(`${root}src/components/${dir}/${dir}.stories.tsx`, "utf8").match(/title: "([^"]+)"/) || [])[1] : undefined;
    components.push({
      name: sym.name,
      import: `import { ${sym.name} } from "@criteria/ui";`,
      figma: { nodeId, url },
      storybook: stories,
      summary: d.s || jsdoc.split("\n")[0],
      variants: d.v?.map(([k, v]) => ({ figma: k, use: v })),
      do: d.do,
      dont: d.dont,
      tokens: d.t,
      props,
    });
  }
}
const pkg = JSON.parse(readFileSync(root + "package.json", "utf8"));
writeFileSync(root + "components.manifest.json", JSON.stringify({ package: pkg.name, version: pkg.version, styles: `${pkg.name}/styles.css`, darkMode: 'class="dark" on <html>', components }, null, 2) + "\n");
console.log(`components.manifest.json: ${components.length} components`);
