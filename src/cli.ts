import { analyze } from "./analyzer";

const path = process.argv[2];
if (!path) {
  console.error("Usage: bun run analyze <html-file>");
  process.exit(1);
}

try {
  const html = await Bun.file(path).text();
  console.log(JSON.stringify(await analyze(html), null, 2));
} catch (error) {
  console.error(`Could not analyze ${path}:`, error);
  process.exitCode = 1;
}
