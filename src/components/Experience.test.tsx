import { render, screen } from "@testing-library/react";
import Experience from "./Experience";
import { experiences } from "@/lib/data";

describe("Experience", () => {
  it("renders the section heading", () => {
    render(<Experience />);
    expect(screen.getByRole("heading", { level: 2, name: "Work experience" })).toBeInTheDocument();
  });

  it("renders each role as a heading with its company", () => {
    render(<Experience />);
    for (const exp of experiences) {
      expect(screen.getByRole("heading", { level: 3, name: exp.role })).toBeInTheDocument();
      expect(screen.getByText(exp.company)).toBeInTheDocument();
    }
  });

  it("renders period, location and description for each role", () => {
    render(<Experience />);
    for (const exp of experiences) {
      expect(screen.getByText(exp.period)).toBeInTheDocument();
      expect(screen.getAllByText(exp.location).length).toBeGreaterThan(0);
      expect(screen.getByText(exp.description)).toBeInTheDocument();
    }
  });

  it("renders skills as plain text joined with a middle dot", () => {
    render(<Experience />);
    for (const exp of experiences) {
      expect(screen.getByText(exp.skills.join(" · "))).toBeInTheDocument();
    }
  });
});
