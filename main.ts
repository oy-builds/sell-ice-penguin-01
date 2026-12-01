import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Free ice cracks, leaks, and fits nothing — mine is cut into smooth, stackable 30 cm bricks with rounded corners, so your chick gets a slide, you get a throne, and the whole colony pays you rent.";

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.argv[2] ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
