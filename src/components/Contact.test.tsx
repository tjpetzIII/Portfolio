import { render, screen } from "@testing-library/react";
import Contact from "./Contact";
import { profile } from "@/lib/data";

describe("Contact", () => {
  it("renders the section heading", () => {
    render(<Contact />);
    expect(screen.getByRole("heading", { level: 2, name: "Get in touch" })).toBeInTheDocument();
  });

  it("links the email button to the profile email", () => {
    render(<Contact />);
    expect(screen.getByRole("link", { name: /say hello/i })).toHaveAttribute(
      "href",
      `mailto:${profile.email}`,
    );
  });

  it("links to GitHub and LinkedIn in a new tab", () => {
    render(<Contact />);
    const github = screen.getByRole("link", { name: /GitHub.*new tab/i });
    const linkedin = screen.getByRole("link", { name: /LinkedIn.*new tab/i });
    expect(github).toHaveAttribute("href", profile.github);
    expect(linkedin).toHaveAttribute("href", profile.linkedin);
    for (const link of [github, linkedin]) {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
  });

  it("tells screen reader users that GitHub and LinkedIn open in a new tab", () => {
    render(<Contact />);
    expect(screen.getByRole("link", { name: /GitHub.*new tab/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /LinkedIn.*new tab/i })).toBeInTheDocument();
  });

  it("renders the copyright line with the current year and name", () => {
    render(<Contact />);
    expect(
      screen.getByText(new RegExp(`${new Date().getFullYear()} ${profile.name}`)),
    ).toBeInTheDocument();
  });
});
