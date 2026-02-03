import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import Hero from "@/components/Hero";

describe("Hero Component", () => {
    it("should render hero section", () => {
        render(
            <BrowserRouter>
                <Hero />
            </BrowserRouter>
        );

        // Check for main heading
        expect(screen.getByText(/Full-Stack Developer/i)).toBeDefined();
        expect(screen.getByText(/MERN Specialist/i)).toBeDefined();
    });

    it("should have CTA links", () => {
        const { container } = render(
            <BrowserRouter>
                <Hero />
            </BrowserRouter>
        );

        // Check for CTA links
        const links = container.querySelectorAll("a");
        expect(links.length).toBeGreaterThan(0);
    });

    it("should display social media links", () => {
        render(
            <BrowserRouter>
                <Hero />
            </BrowserRouter>
        );

        // Check for social links
        expect(screen.getByLabelText(/LinkedIn/i)).toBeDefined();
        expect(screen.getByLabelText(/GitHub/i)).toBeDefined();
        expect(screen.getByLabelText(/Email/i)).toBeDefined();
    });
});
