// checkPermutation.test.ts
import { describe, it, expect } from "vitest";
import { checkPermutation } from "./solution";

describe("checkPermutation", () => {
  describe("valid permutations → should return true", () => {
    it("returns true for simple anagrams", () => {
      expect(checkPermutation("abc", "cba")).toBe(true);
    });

    it("returns true when strings are identical", () => {
      expect(checkPermutation("abc", "abc")).toBe(true);
    });

    it("returns true for single repeated characters", () => {
      expect(checkPermutation("aaa", "aaa")).toBe(true);
    });

    it("returns true when whitespace is included", () => {
      expect(checkPermutation("god ", "dog ")).toBe(true);
    });

    it("returns true for two empty strings", () => {
      expect(checkPermutation("", "")).toBe(true);
    });

    it("returns true for single character strings", () => {
      expect(checkPermutation("x", "x")).toBe(true);
    });
  });

  describe("invalid permutations → should return false", () => {
    it("returns false when lengths differ", () => {
      expect(checkPermutation("abc", "cbad")).toBe(false);
    });

    it("returns false when character frequencies differ", () => {
      expect(checkPermutation("aab", "bba")).toBe(false);
    });

    it("returns false when comparison is case-sensitive", () => {
      expect(checkPermutation("God", "dog")).toBe(false);
    });

    it("returns false when one string is empty and the other is not", () => {
      expect(checkPermutation("", "a")).toBe(false);
    });

    it("returns false for single character mismatch", () => {
      expect(checkPermutation("a", "b")).toBe(false);
    });

    it("returns false when whitespace count differs", () => {
      expect(checkPermutation("dog ", "dog")).toBe(false);
    });
  });

  describe("edge cases", () => {
    it("handles strings with special characters", () => {
      expect(checkPermutation("a!b@", "@b!a")).toBe(true);
    });

    it("handles strings with numbers", () => {
      expect(checkPermutation("123", "321")).toBe(true);
    });

    it("handles strings with repeated and mixed characters", () => {
      expect(checkPermutation("aabbcc", "ccbbaa")).toBe(true);
      expect(checkPermutation("aabbcc", "aabbcd")).toBe(false);
    });
  });
});
