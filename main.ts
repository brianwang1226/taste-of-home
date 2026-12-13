import { writeFileSync, mkdirSync } from "node:fs";
// Taste of Home: One Line, One Trick — one home recipe line naming a dish
// and the one trick that makes it taste like home. Gate 1-200 chars
// (competition.yaml). Judge: pairwise, GLM-5.3-flash; mouth-watering first,
// then humour, then how specific and doable the trick is.
const entry = "Grandma's tomato sauce: six tomatoes, one dented pot, one parmesan rind. Simmer till the spoon stands — the rind is the trick.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry);
