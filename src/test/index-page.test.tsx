import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Index from "@/pages/Index";

describe("Index page", () => {
  it("renders a resume preview and can switch to LaTeX source", () => {
    render(<Index />);

    expect(screen.getByRole("button", { name: "Preview" })).toBeInTheDocument();
    expect(screen.getByText("Your Name Here")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "LaTeX Code" }));

    expect(screen.getByText(/\\documentclass\[a4paper,10pt\]\{article\}/)).toBeInTheDocument();
  });
});
