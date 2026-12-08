import { render, screen } from "@testing-library/react";
import Footer from "./Footer";

describe("Footer", () => {
  it("renders as the page's contentinfo landmark", () => {
    render(<Footer />);
    expect(screen.getByRole("contentinfo")).toHaveTextContent("Built with Next.js & Tailwind CSS");
  });
});
