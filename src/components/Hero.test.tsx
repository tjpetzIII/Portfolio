import { render, screen } from "@testing-library/react";
import Hero from "./Hero";
import { profile } from "@/lib/data";

describe("Hero", () => {
  it("renders the profile name", () => {
    render(<Hero />);
    expect(screen.getByRole("heading", { level: 1, name: profile.name })).toBeInTheDocument();
  });

  it("renders the profile title", () => {
    render(<Hero />);
    expect(screen.getByText(profile.title)).toBeInTheDocument();
  });

  it("renders the profile title as a paragraph, not a heading", () => {
    render(<Hero />);
    expect(screen.getByText(profile.title).tagName).toBe("P");
    expect(screen.queryByRole("heading", { name: profile.title })).not.toBeInTheDocument();
  });

  it("renders the location", () => {
    render(<Hero />);
    expect(screen.getByText(profile.location)).toBeInTheDocument();
  });

  it("has a mailto link for get in touch", () => {
    render(<Hero />);
    const link = screen.getByRole("link", { name: /get in touch/i });
    expect(link).toHaveAttribute("href", `mailto:${profile.email}`);
  });

  it("has a link to the experience section", () => {
    render(<Hero />);
    const link = screen.getByRole("link", { name: /view my work/i });
    expect(link).toHaveAttribute("href", "#experience");
  });
});
