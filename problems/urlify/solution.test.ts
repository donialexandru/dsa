import { describe, it, expect } from "vitest";
import { urlify } from "./solution";

describe("urlify", () => {
  describe("strings with spaces → should replace with %20", () => {
    it("replaces a single space between words", () => {
      expect(urlify("Hello World  ", 11)).toBe("Hello%20World");
    });

    it("replaces multiple spaces — CTCI example", () => {
      expect(urlify("Mr John Smith    ", 13)).toBe("Mr%20John%20Smith");
    });

    it("replaces all spaces in a multi-word string", () => {
      expect(urlify("a b c      ", 5)).toBe("a%20b%20c");
    });

    it("replaces a leading space", () => {
      expect(urlify(" leading  ", 8)).toBe("%20leading");
    });

    it("replaces a trailing space (within trueLength)", () => {
      expect(urlify("trailing   ", 9)).toBe("trailing%20");
    });

    it("replaces spaces when the entire string is spaces", () => {
      expect(urlify("    ", 2)).toBe("%20%20");
    });
  });

  describe("strings without spaces → should return unchanged", () => {
    it("returns the same string when no spaces are present", () => {
      expect(urlify("NoSpaces", 8)).toBe("NoSpaces");
    });

    it("returns a single character unchanged", () => {
      expect(urlify("a", 1)).toBe("a");
    });
  });

  describe("trueLength boundary → should only process up to trueLength", () => {
    it("ignores trailing buffer spaces beyond trueLength", () => {
      expect(urlify("abc      ", 3)).toBe("abc");
    });

    it("only encodes spaces within the trueLength range", () => {
      expect(urlify("a b      ", 3)).toBe("a%20b");
    });

    it("handles trueLength equal to full string length (no buffer)", () => {
      expect(urlify("Hi There", 8)).toBe("Hi%20There");
    });
  });

  describe("edge cases", () => {
    it("handles an empty string with trueLength 0", () => {
      expect(urlify("", 0)).toBe("");
    });

    it("handles a single space with trueLength 1", () => {
      expect(urlify("   ", 1)).toBe("%20");
    });

    it("handles strings with special characters alongside spaces", () => {
      expect(urlify("a! b@  ", 5)).toBe("a!%20b@");
    });

    it("handles strings with numbers and spaces", () => {
      expect(urlify("1 2 3      ", 5)).toBe("1%202%203");
    });
  });
});
