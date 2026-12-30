import { describe, expect, test } from "bun:test";
import { analyze } from "../src/analyzer";

test("valid fixture passes all six rules", async () => {
  const results = await analyze(await Bun.file("fixtures/valid.html").text());
  expect(results.map(({ rule, status }) => ({ rule, status }))).toEqual([
    { rule: "page-title", status: "pass" },
    { rule: "meta-description", status: "pass" },
    { rule: "viewport", status: "pass" },
    { rule: "html-lang", status: "pass" },
    { rule: "canonical-link", status: "pass" },
    { rule: "robots-meta", status: "pass" },
  ]);
});

describe("page title", () => {
  test("accepts a non-empty title in the head", async () => {
    expect(
      await analyze("<html><head><title>WebLens</title></head></html>"),
    ).toEqual([
      { rule: "page-title", status: "pass", message: "Page title is present" },
      {
        rule: "meta-description",
        status: "warning",
        message: "Missing or empty meta description",
      },
      {
        rule: "viewport",
        status: "warning",
        message: "Missing viewport meta tag",
      },
      {
        rule: "html-lang",
        status: "warning",
        message: "Missing or empty HTML lang attribute",
      },
      {
        rule: "canonical-link",
        status: "warning",
        message: "Missing or empty canonical link",
      },
      {
        rule: "robots-meta",
        status: "warning",
        message: "Missing or empty robots meta tag content",
      },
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

describe("robots meta", () => {
  test("accepts non-empty content on a robots meta tag in the head", async () => {
    for (const tag of [
      '<meta name="robots" content="noindex">',
      '<meta NAME="Robots" content="anything">',
      '<meta name="robots" content=""><meta name="&#114;obots" content="follow">',
    ]) {
      expect((await analyze(`<html><head>${tag}</head></html>`))[5]).toEqual({
        rule: "robots-meta",
        status: "pass",
        message: "Robots meta tag has non-empty content",
      });
    }
  });

  test("warns when a qualifying robots meta tag is missing or empty", async () => {
    for (const html of [
      "<html><head></head></html>",
      '<html><head><meta name="robots"></head></html>',
      '<html><head><meta name="robots" content="  "></head></html>',
      '<html><head><meta name="robots" content="&#32;"></head></html>',
      '<html><head><meta name="googlebot" content="noindex"></head></html>',
      '<html><head></head><body><meta name="robots" content="noindex"></body></html>',
    ]) {
      expect((await analyze(html))[5]).toEqual({
        rule: "robots-meta",
        status: "warning",
        message: "Missing or empty robots meta tag content",
      });
    }
  });
});

describe("HTML lang", () => {
  test("accepts any non-empty lang value on the html element", async () => {
    for (const value of ["en", " en-US ", "not a language tag"]) {
      expect((await analyze(`<html lang="${value}"></html>`))[3]).toEqual({
        rule: "html-lang",
        status: "pass",
        message: "HTML lang attribute is present",
      });
    }
  });

  test("warns when the html lang is absent or blank", async () => {
    for (const html of [
      "<html></html>",
      '<html lang=""></html>',
      '<html lang="  "></html>',
      '<html><body lang="en"></body></html>',
      '<p lang="en">No html element</p>',
    ]) {
      expect((await analyze(html))[3]).toEqual({
        rule: "html-lang",
        status: "warning",
        message: "Missing or empty HTML lang attribute",
      });
    }
  });
});

describe("canonical link", () => {
  test("accepts a canonical rel token and non-empty href in the head", async () => {
    for (const tag of [
      '<link rel="canonical" href="/page">',
      '<link REL="alternate CANONICAL\tnext" href="https://example.com/">',
      '<link rel="canonical" href=""><link rel="canonical" href="relative">',
    ]) {
      expect((await analyze(`<html><head>${tag}</head></html>`))[4]).toEqual({
        rule: "canonical-link",
        status: "pass",
        message: "Canonical link is present",
      });
    }
  });

  test("warns when no qualifying link is in the head", async () => {
    for (const html of [
      "<html><head></head></html>",
      '<html><head><link rel="canonical"></head></html>',
      '<html><head><link rel="canonical" href="  "></head></html>',
      '<html><head><link rel="notcanonical" href="/page"></head></html>',
      '<html><head><link href="/page"></head></html>',
      '<html><head><link rel="canonical"><link rel="alternate" href="/page"></head></html>',
      '<html><head></head><body><link rel="canonical" href="/page"></body></html>',
    ]) {
      expect((await analyze(html))[4]).toEqual({
        rule: "canonical-link",
        status: "warning",
        message: "Missing or empty canonical link",
      });
    }
  });
});

describe("meta description", () => {
  test("accepts the valid fixture", async () => {
    const results = await analyze(await Bun.file("fixtures/valid.html").text());
    expect(results[1]?.status).toBe("pass");
  });

  test("accepts a non-empty description, including after an empty one", async () => {
    const results = await analyze(
      '<html><head><meta name="description" content=" "><meta NAME="Description" content="A page"></head></html>',
    );
    expect(results[1]).toEqual({
      rule: "meta-description",
      status: "pass",
      message: "Meta description is present",
    });
  });

  test("warns when a head description is missing or has no content", async () => {
    for (const html of [
      "<html><head></head></html>",
      '<html><head><meta name="description"></head></html>',
      '<html><head><meta name="description" content="  "></head></html>',
      '<html><head><meta name="keywords" content="example"></head></html>',
      '<html><head></head><body><meta name="description" content="Outside head"></body></html>',
    ]) {
      expect((await analyze(html))[1]).toEqual({
        rule: "meta-description",
        status: "warning",
        message: "Missing or empty meta description",
      });
    }
  });
});

describe("viewport", () => {
  test("accepts a declaration in the head regardless of content", async () => {
    for (const tag of [
      '<meta name="viewport">',
      '<meta NAME="ViewPort" content="">',
      '<meta name="viewport" content="width=device-width">',
      '<meta name="viewport"><meta name="viewport">',
    ]) {
      expect((await analyze(`<html><head>${tag}</head></html>`))[2]).toEqual({
        rule: "viewport",
        status: "pass",
        message: "Viewport meta tag is present",
      });
    }
  });

  test("warns when no viewport is declared in the head", async () => {
    for (const html of [
      "<html><head></head></html>",
      '<html><head><meta name="description"></head></html>',
      '<html><head><meta name=" viewport "></head></html>',
      '<html><head></head><body><meta name="viewport"></body></html>',
    ]) {
      expect((await analyze(html))[2]).toEqual({
        rule: "viewport",
        status: "warning",
        message: "Missing viewport meta tag",
      });
    }
  });
});

describe("HTML character references", () => {
  test("treats encoded whitespace as empty in text and attributes", async () => {
    const results = await analyze(
      '<html lang="&#32;"><head><title>&nbsp;</title><meta name="description" content="&#x20;"><link rel="canonical" href="&#32;"></head></html>',
    );
    for (const rule of [
      "page-title",
      "meta-description",
      "html-lang",
      "canonical-link",
    ]) {
      expect(results.find((result) => result.rule === rule)?.status).toBe(
        "warning",
      );
    }
  });

  test("recognizes encoded characters in metadata names and rel tokens", async () => {
    const results = await analyze(
      '<html><head><title>A &amp; B</title><meta name="&#100;escription" content="A page"><meta name="&#118;iewport"><link rel="&#99;anonical" href="/page"></head></html>',
    );
    for (const rule of [
      "page-title",
      "meta-description",
      "viewport",
      "canonical-link",
    ]) {
      expect(results.find((result) => result.rule === rule)?.status).toBe(
        "pass",
      );
    }
  });

  test("does not decode encoded ampersands twice", async () => {
    const results = await analyze(
      "<html><head><title>&amp;#32;</title></head></html>",
    );
    expect(results.find((result) => result.rule === "page-title")?.status).toBe(
      "pass",
    );
  });
});
