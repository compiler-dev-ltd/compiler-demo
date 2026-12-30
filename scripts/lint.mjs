// Checks that every file parses and has no trailing spaces.
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";

let bad = 0;
for (const dir of ["src", "test", "scripts"]) {
  for (const name of readdirSync(dir)) {
    const file = `${dir}/${name}`;
    execFileSync(process.execPath, ["--check", file], { stdio: "inherit" });
    readFileSync(file, "utf8").split("\n").forEach((line, i) => {
      if (/\s$/.test(line)) {
        console.error(`${file}:${i + 1} trailing space`);
        bad++;
      }
    });
  }
}
if (bad) process.exit(1);
console.log("lint: ok");
