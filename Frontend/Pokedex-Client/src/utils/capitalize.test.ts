import { describe, it, expect } from "vitest";
import capitalize from "./capitalize";

describe("capitalize", () => {
    it("should capitalize the first letter", () => {
        expect(capitalize("pokemon")).toBe("Pokemon");
    });

    it("should leave an already capitalized word unchanged", () => {
        expect(capitalize("Pokemon")).toBe("Pokemon");
    });

    it("should return an empty string when input is empty", () => {
        expect(capitalize("")).toBe("");
    });

    it("should capitalize a single character", () => {
        expect(capitalize("p")).toBe("P");
    });

    it("should not modify a string starting with a number", () => {
        expect(capitalize("123pokemon")).toBe("123pokemon");
    });
});