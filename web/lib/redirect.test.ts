import { describe, expect, it } from "vitest";
import { getSafeRedirectPath } from "./redirect";

describe("getSafeRedirectPath", () => {
  it.each([
    ["/claims", "/claims"],
    ["/claims?status=open", "/claims?status=open"],
    ["/claims#top", "/claims#top"],
    ["/claims/42?tab=notes#history", "/claims/42?tab=notes#history"],
    // An encoded tab stays part of the path on this site
    ["/%09/example.com", "/%09/example.com"],
  ])("keeps the same-site path %j", (value, expected) => {
    expect(getSafeRedirectPath(value)).toBe(expected);
  });

  it.each([
    ["absolute URL", "https://example.com"],
    ["protocol-relative URL", "//example.com"],
    ["backslash, read as a slash", "/\\example.com"],
    ["tab, stripped by the URL parser", "/\t/example.com"],
    ["newline, stripped by the URL parser", "/\n/example.com"],
    ["javascript: URL", "javascript:alert(1)"],
    ["the made-up origin itself", "http://n/claims"],
    ["relative path", "claims"],
    ["empty string", ""],
  ])("falls back to / for %s", (_name, value) => {
    expect(getSafeRedirectPath(value)).toBe("/");
  });

  it.each([
    ["null", null],
    ["undefined", undefined],
    ["a File", new File([""], "next")],
  ])("falls back to / for %s", (_name, value) => {
    expect(getSafeRedirectPath(value)).toBe("/");
  });

  it("uses the given fallback", () => {
    expect(getSafeRedirectPath("//example.com", "/claims")).toBe("/claims");
  });
});
