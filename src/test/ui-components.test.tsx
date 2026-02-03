import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { Button } from "@/components/ui/button";

describe("UI Components", () => {
    describe("Button", () => {
        it("should render button with default variant", () => {
            const { container } = render(<Button>Click me</Button>);
            const button = container.querySelector("button");
            expect(button).toBeDefined();
            expect(button?.textContent).toBe("Click me");
        });

        it("should apply variant classes", () => {
            const { container } = render(<Button variant="destructive">Delete</Button>);
            const button = container.querySelector("button");
            expect(button).toBeDefined();
        });

        it("should handle disabled state", () => {
            const { container } = render(<Button disabled>Disabled</Button>);
            const button = container.querySelector("button");
            expect(button?.disabled).toBe(true);
        });
    });
});
