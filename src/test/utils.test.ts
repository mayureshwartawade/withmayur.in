import { describe, it, expect } from "vitest";
import { cn } from "@/lib/utils";

describe("Utility Functions", () => {
    describe("cn (className merger)", () => {
        it("should merge class names", () => {
            const result = cn("class1", "class2");
            expect(result).toBe("class1 class2");
        });

        it("should handle conditional classes", () => {
            const result = cn("base", false && "hidden", "visible");
            expect(result).toBe("base visible");
        });

        it("should handle undefined and null", () => {
            const result = cn("base", undefined, null, "end");
            expect(result).toBe("base end");
        });

        it("should merge tailwind classes correctly", () => {
            const result = cn("px-2 py-1", "px-4");
            // Should override px-2 with px-4
            expect(result).toContain("px-4");
            expect(result).toContain("py-1");
        });
    });
});
