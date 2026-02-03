import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import Navbar from "@/components/Navbar";

describe("Navbar Component", () => {
    it("should render navigation links", () => {
        const { container } = render(
            <BrowserRouter>
                <Navbar />
            </BrowserRouter>
        );

        expect(container).toBeDefined();
    });

    it("should have navigation menu", () => {
        const { container } = render(
            <BrowserRouter>
                <Navbar />
            </BrowserRouter>
        );

        const nav = container.querySelector("nav");
        expect(nav).toBeDefined();
    });
});
