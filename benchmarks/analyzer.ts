import { analyze } from "../src/analyzer";

// Read fixed fixtures once so samples measure analysis rather than file I/O.
const inputs = await Promise.all([
  Bun.file(new URL("../fixtures/valid.html", import.meta.url)).text(),
  Bun.file(new URL("../fixtures/missing-title.html", import.meta.url)).text(),
]);
const warmupRounds = 500;
const roundsPerSample = 10_000;
const sampleCount = 9;

async function runRounds(rounds: number): Promise<void> {
  for (let round = 0; round < rounds; round++) {
    for (const html of inputs) {
      await analyze(html);
    }
  }
}

await runRounds(warmupRounds);
const samplesMs: number[] = [];
for (let sample = 0; sample < sampleCount; sample++) {
  const start = performance.now();
  await runRounds(roundsPerSample);
  samplesMs.push(performance.now() - start);
}

const sorted = [...samplesMs].sort((a, b) => a - b);
console.log(
  JSON.stringify(
    {
      runtime: `Bun ${Bun.version}`,
      fixtures: ["valid.html", "missing-title.html"],
      warmupRounds,
      sampleCount,
      roundsPerSample,
      analysesPerSample: roundsPerSample * inputs.length,
      samplesMs: samplesMs.map((value) => Number(value.toFixed(2))),
      medianMs: Number(sorted[Math.floor(sampleCount / 2)]!.toFixed(2)),
    },
    null,
    2,
  ),
);
