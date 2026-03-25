import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Index from "@/pages/Index";

describe("Index page", () => {
  it("renders a resume preview and can switch to LaTeX source", () => {
    render(<Index />);

    expect(screen.getByText("Resume Preview")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Your Name Here" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "LaTeX" }));

    expect(screen.getByText(/resume\.tex/)).toBeInTheDocument();
    expect(screen.getByText(/\\documentclass\[a4paper,10pt\]\{article\}/)).toBeInTheDocument();
  });
});
