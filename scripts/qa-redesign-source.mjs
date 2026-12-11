import { createRequire } from "node:module";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import assert from "node:assert/strict";

// Optional compiler path permits syntax verification on workstations whose
// project dependencies cannot yet be installed. It never replaces typecheck.
const compiler = process.env.QA_TYPESCRIPT_PATH;
const ts = compiler ? createRequire(import.meta.url)(compiler) : null;
const files = [];
function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = dir + "/" + entry.name;
    if (entry.isDirectory()) walk(path);
    else if (/\.(tsx?|css)$/.test(path) && !path.endsWith(".d.ts")) files.push(path);
  }
}
["app", "components", "config", "data", "features"].forEach(walk);
let errors = 0, imports = 0, syntax = 0;
for (const file of files) {
  const source = readFileSync(file, "utf8");
  if (/\.css$/.test(file)) {
    assert(!/(?:linear|radial|conic)-gradient|backdrop-filter\s*:\s*blur/.test(source), "Forbidden effect in " + file);
    continue;
  }
  if (ts) {
    const result = ts.transpileModule(source, { fileName: file, reportDiagnostics: true, compilerOptions: { jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext, isolatedModules: true } });
    for (const diagnostic of result.diagnostics ?? []) {
      if (diagnostic.category !== ts.DiagnosticCategory.Error) continue;
      console.error(file, ts.flattenDiagnosticMessageText(diagnostic.messageText, "\n"));
      errors++;
    }
    syntax++;
  }
  for (const match of source.matchAll(/from\s+["'](@\/[^"']+|\.[^"']+)["']/g)) {
    const target = match[1].startsWith("@/") ? resolve(match[1].slice(2)) : resolve(dirname(file), match[1]);
    if (!["", ".ts", ".tsx", "/index.ts", "/index.tsx"].some(ext => existsSync(target + ext))) {
      console.error("Missing local import", file, match[1]); errors++;
    }
    imports++;
  }
}
const css = readFileSync("app/globals.css", "utf8");
for (const token of ["background","surface","surface-secondary","surface-inverse","text-primary","text-secondary","text-inverse","brand-primary","brand-accent","border","action-primary","action-secondary","focus","success","warning","error","disabled"]) assert(css.includes("--" + token + ":"), token);
assert(css.includes("prefers-reduced-motion"));
assert(css.includes(":focus-visible"));
assert(css.includes("@media(max-width:359px)"));
assert(readFileSync("components/LeadForm.tsx","utf8").includes("Предыдущий шаг"));
assert(readFileSync("components/MaterialStudy.tsx","utf8").includes('e.key === "ArrowRight"'));
const missing = [];
for (const f of files.filter(f=>f.endsWith(".tsx"))) for (const m of readFileSync(f,"utf8").matchAll(/(?:src|href)=["'](\/(?:images|fonts|brand)\/[^"']+)["']/g)) if (!existsSync("public" + m[1])) missing.push({file:f,asset:m[1]});
console.log(JSON.stringify({files:files.length,syntaxChecked:syntax,localImportsChecked:imports,errors,missingLiteralAssets:missing,compilerAvailable:Boolean(ts)},null,2));
if(errors || missing.length) process.exitCode = 1;
