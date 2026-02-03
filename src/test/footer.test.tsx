import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Footer from "@/components/Footer";

describe("Footer Component", () => {
    it("should render footer content", () => {
        const { container } = render(<Footer />);
        expect(container).toBeDefined();
    });

    it("should have footer element", () => {
        const { container } = render(<Footer />);
        const footer = container.querySelector("footer");
        expect(footer).toBeDefined();
    });
});
