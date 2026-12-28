import { describe, expect, test } from "bun:test";
import { analyze } from "../src/analyzer";

describe("page title", () => {
  test("accepts a non-empty title in the head", async () => {
    expect(
      await analyze("<html><head><title>WebLens</title></head></html>"),
    ).toEqual([
      { rule: "page-title", status: "pass", message: "Page title is present" },
    ]);
  });

  test("warns when the title is absent or blank", async () => {
    for (const html of [
      "<html><head></head></html>",
      "<html><head><title>  </title></head></html>",
    ]) {
      expect((await analyze(html))[0]?.status).toBe("warning");
    }
  });

  test("reads the checked-in fixtures", async () => {
    expect(
      (await analyze(await Bun.file("fixtures/valid.html").text()))[0]?.status,
    ).toBe("pass");
    expect(
      (await analyze(await Bun.file("fixtures/missing-title.html").text()))[0]
        ?.status,
    ).toBe("warning");
  });
});
