import * as fs from "fs";
import * as path from "path";

async function runChallenges() {
  const challengesDir = path.join(__dirname, "challenges");

  // Get all day directories
  const dayDirs = fs
    .readdirSync(challengesDir, { withFileTypes: true })
    .filter((dirent) => dirent.isDirectory())
    .map((dirent) => dirent.name)
    .sort();

  for (const dayDir of dayDirs) {
    const modulePath = path.join(challengesDir, dayDir);

    try {
      const module = await import(modulePath);

      console.log(`\n=== ${dayDir} ===`);

      if (typeof module.part1 === "function") {
        const result = module.part1();
        console.log(`Part 1: ${result}`);
      }

      if (typeof module.part2 === "function") {
        const result = module.part2();
        console.log(`Part 2: ${result}`);
      }
    } catch (error) {
      console.error(`Error running ${dayDir}:`, error);
    }
  }
}

runChallenges();
