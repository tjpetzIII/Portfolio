import { render, screen } from "@testing-library/react";
import Projects from "./Projects";
import { projects } from "@/lib/data";

describe("Projects", () => {
  it("renders the section heading", () => {
    render(<Projects />);
    expect(screen.getByRole("heading", { level: 2, name: "Personal projects" })).toBeInTheDocument();
  });

  it("renders each project's name, description and tech", () => {
    render(<Projects />);
    for (const project of projects) {
      expect(screen.getByRole("heading", { level: 3, name: project.name })).toBeInTheDocument();
      expect(screen.getByText(project.description)).toBeInTheDocument();
      expect(screen.getByText(project.tech.join(" · "))).toBeInTheDocument();
    }
  });

  it("renders a source link for each project that has one", () => {
    render(<Projects />);
    const links = screen.queryAllByRole("link", { name: /Source code.*new tab/i });
    const expected = projects.filter((p) => p.github).map((p) => p.github);
    expect(links.map((l) => l.getAttribute("href"))).toEqual(expected);
  });

  it("renders a live link only for projects that have one", () => {
    render(<Projects />);
    const links = screen.queryAllByRole("link", { name: /Live site.*new tab/i });
    const expected = projects.filter((p) => p.live).map((p) => p.live);
    expect(links.map((l) => l.getAttribute("href"))).toEqual(expected);
  });

  it("opens external links in a new tab safely", () => {
    render(<Projects />);
    for (const link of screen.queryAllByRole("link")) {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
  });

  it("adds \"(opens in a new tab)\" to every external link", () => {
    render(<Projects />);
    const external = screen.queryAllByRole("link");
    expect(external.length).toBeGreaterThan(0);
    for (const link of external) {
      expect(link).toHaveTextContent("(opens in a new tab)");
    }
  });
});
