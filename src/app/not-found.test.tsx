import { render, screen } from "@testing-library/react";
import NotFound from "./not-found";

describe("NotFound", () => {
  it("renders the error heading", () => {
    render(<NotFound />);
    expect(screen.getByRole("heading", { level: 1, name: /this page doesn't exist/i })).toBeInTheDocument();
  });

  it("links back to the home page", () => {
    render(<NotFound />);
    expect(screen.getByRole("link", { name: /back to home/i })).toHaveAttribute("href", "/");
  });

  it("links to the travel page", () => {
    render(<NotFound />);
    expect(screen.getByRole("link", { name: /traveled/i })).toHaveAttribute("href", "/travel");
  });
});
