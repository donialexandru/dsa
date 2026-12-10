import { describe, it, expect, vi, afterEach } from "vitest";
import { isUnique } from "./solution";

// Helper: builds a string of every ASCII character (codes 0–127), each appearing once
const allAsciiChars = (): string =>
  Array.from({ length: 128 }, (_, i) => String.fromCharCode(i)).join("");

describe("isUnique", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe("edge cases", () => {
    it("returns true for an empty string", () => {
      expect(isUnique("")).toBe(true);
    });

    it("returns true for a single character", () => {
      expect(isUnique("a")).toBe(true);
    });

    it("returns false for two identical characters", () => {
      expect(isUnique("aa")).toBe(false);
    });
  });

  describe("strings with all unique characters", () => {
    it.each([
      ["abc"],
      ["abcdefghijklmnopqrstuvwxyz"],
      ["ABCDEFGHIJKLMNOPQRSTUVWXYZ"],
      ["0123456789"],
      ["!@#$%^&*()"],
      ["a1B2c3"],
    ])('returns true for "%s"', (input) => {
      expect(isUnique(input)).toBe(true);
    });
  });

  describe("strings with duplicate characters", () => {
    it.each([
      ["hello", "duplicate in the middle"],
      ["abca", "duplicate at start and end"],
      ["aabc", "duplicate at the beginning"],
      ["abcc", "duplicate at the end"],
      ["112", "duplicate digits"],
      ["!!", "duplicate symbols"],
    ])('returns false for "%s" (%s)', (input) => {
      expect(isUnique(input)).toBe(false);
    });
  });

  describe("case sensitivity", () => {
    it("treats uppercase and lowercase as different characters", () => {
      expect(isUnique("aA")).toBe(true);
      expect(isUnique("AaBbCc")).toBe(true);
    });
  });

  describe("whitespace and special characters", () => {
    it("counts a single space as a character", () => {
      expect(isUnique("a b")).toBe(true);
    });

    it("detects duplicate spaces", () => {
      expect(isUnique("a b c")).toBe(false);
    });

    it("handles control characters like tab and newline", () => {
      expect(isUnique("\t\n\r")).toBe(true);
      expect(isUnique("\n\n")).toBe(false);
    });

    it("handles the null character (code 0)", () => {
      expect(isUnique("\0a")).toBe(true);
      expect(isUnique("\0\0")).toBe(false);
    });

    it("handles the last ASCII character (code 127, DEL)", () => {
      const del = String.fromCharCode(127);
      expect(isUnique(`a${del}`)).toBe(true);
      expect(isUnique(`${del}${del}`)).toBe(false);
    });
  });

  describe("charset boundary (pigeonhole principle)", () => {
    it(`returns true for all ${128} ASCII characters exactly once`, () => {
      const input = allAsciiChars();
      expect(input).toHaveLength(128);
      expect(isUnique(input)).toBe(true);
    });

    it(`returns false for a string of length ${128 + 1}`, () => {
      const input = allAsciiChars() + "a";
      expect(isUnique(input)).toBe(false);
    });

    it("returns early without scanning characters when length > charset size", () => {
      const spy = vi.spyOn(String.prototype, "charCodeAt");
      const input = "a".repeat(128 + 1);

      expect(isUnique(input)).toBe(false);
      expect(spy).not.toHaveBeenCalled();
    });
  });

  describe("early exit on first duplicate", () => {
    it("stops scanning as soon as a duplicate is found", () => {
      const spy = vi.spyOn(String.prototype, "charCodeAt");

      // Duplicate found at index 1, so only 2 characters are inspected
      expect(isUnique("aabcdefg")).toBe(false);
      expect(spy).toHaveBeenCalledTimes(2);
    });
  });

  describe("independence between calls", () => {
    it("does not leak state between calls", () => {
      expect(isUnique("abc")).toBe(true);
      expect(isUnique("abc")).toBe(true); // would fail if charSet were shared
      expect(isUnique("cba")).toBe(true);
    });
  });
});
