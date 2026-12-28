import { cp, copyFile, mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.dirname(fileURLToPath(new URL("../package.json", import.meta.url)));
const publicRoot = path.join(projectRoot, "public");

await mkdir(publicRoot, { recursive: true });

const rootFiles = await readdir(projectRoot, { withFileTypes: true });
const htmlFiles = rootFiles.filter(file => file.isFile() && file.name.endsWith(".html"));
await Promise.all(htmlFiles.map(file =>
  copyFile(path.join(projectRoot, file.name), path.join(publicRoot, file.name))
));

for (const directory of ["assets", "css"]) {
  await cp(
    path.join(projectRoot, directory),
    path.join(publicRoot, directory),
    { recursive: true }
  );
}

const clientScripts = await readdir(path.join(projectRoot, "js"), { withFileTypes: true });
const publicJsRoot = path.join(publicRoot, "js");
await mkdir(publicJsRoot, { recursive: true });
await Promise.all(clientScripts
  .filter(file => file.isFile() && file.name.endsWith(".js") && file.name !== "server.js")
  .map(file => copyFile(
    path.join(projectRoot, "js", file.name),
    path.join(publicJsRoot, file.name)
  )));

console.log(`Prepared ${htmlFiles.length} HTML pages and frontend assets for Vercel.`);
