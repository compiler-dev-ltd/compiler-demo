// Copies the sources to dist/ with a file list.
import { cpSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";

mkdirSync("dist", { recursive: true });
cpSync("src", "dist", { recursive: true });
writeFileSync("dist/files.json", JSON.stringify(readdirSync("src"), null, 2));
console.log("build: ok");
