import { describe, it, expect } from "vitest";
import { tokenize } from "../src/algorithms/tokenizer.js";

describe("Tokenizer", () => {
  it("converts text to lowercase", () => {
    expect(tokenize("HELLO Atlas")).toEqual(["hello", "atlas"]);
  });

  it("removes punctuation as separators", () => {
    expect(tokenize("Hello, World!")).toEqual(["hello", "world"]);
  });

  it("handles multiple spaces", () => {
    expect(tokenize("hello     world")).toEqual(["hello", "world"]);
  });

  it("handles empty strings", () => {
    expect(tokenize("")).toEqual([]);
  });

  it("handles numbers", () => {
    expect(tokenize("Atlas 2026 Version 2")).toEqual([
      "atlas",
      "2026",
      "version",
      "2",
    ]);
  });

  it("supports Unicode letters", () => {
    expect(tokenize("CAFÉ 東京")).toEqual(["café", "東京"]);
  });

  it("rejects non-string input", () => {
    expect(() => tokenize(123)).toThrow(TypeError);
  });
});
