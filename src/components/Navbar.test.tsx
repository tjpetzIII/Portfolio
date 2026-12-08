import { fireEvent, render, screen, within } from "@testing-library/react";
import Navbar from "./Navbar";
import { profile } from "@/lib/data";

const mockUsePathname = jest.fn();

jest.mock("next/navigation", () => ({
  usePathname: () => mockUsePathname(),
}));

// ThemeSwitcher has its own tests and touches matchMedia/localStorage.
jest.mock("./ThemeSwitcher", () => ({
  __esModule: true,
  default: () => <button type="button">theme</button>,
}));

const SECTION_LINKS = ["About", "Experience", "Certifications", "Projects", "Activities", "Contact"];

describe("Navbar", () => {
  beforeEach(() => {
    mockUsePathname.mockReturnValue("/");
  });

  it("renders the site name linking to the about section", () => {
    render(<Navbar />);
    expect(screen.getByRole("link", { name: profile.name })).toHaveAttribute("href", "#about");
  });

  it("renders every section link and the travel link", () => {
    render(<Navbar />);
    for (const label of [...SECTION_LINKS, "Travel"]) {
      expect(screen.getByRole("link", { name: label })).toBeInTheDocument();
    }
    expect(screen.getByRole("link", { name: "Travel" })).toHaveAttribute("href", "/travel");
  });

  it("uses in-page anchors on the home page", () => {
    render(<Navbar />);
    expect(screen.getByRole("link", { name: "Experience" })).toHaveAttribute("href", "#experience");
  });

  it("points section links back to the home page on other pages", () => {
    mockUsePathname.mockReturnValue("/travel");
    render(<Navbar />);
    expect(screen.getByRole("link", { name: profile.name })).toHaveAttribute("href", "/#about");
    expect(screen.getByRole("link", { name: "Experience" })).toHaveAttribute("href", "/#experience");
    expect(screen.getByRole("link", { name: "Travel" })).toHaveAttribute("href", "/travel");
  });

  it("opens and closes the mobile menu with the toggle button", () => {
    render(<Navbar />);
    const toggle = screen.getByRole("button", { name: "Menu" });
    expect(toggle).toHaveTextContent("Menu");
    expect(screen.getAllByRole("link", { name: "Contact" })).toHaveLength(1);

    fireEvent.click(toggle);
    expect(toggle).toHaveTextContent("Close");
    expect(screen.getAllByRole("link", { name: "Contact" })).toHaveLength(2);

    fireEvent.click(toggle);
    expect(toggle).toHaveTextContent("Menu");
    expect(screen.getAllByRole("link", { name: "Contact" })).toHaveLength(1);
  });

  it("names the mobile menu button after its visible text", () => {
    render(<Navbar />);
    const toggle = screen.getByRole("button", { name: "Menu" });
    expect(toggle).not.toHaveAttribute("aria-label");
    fireEvent.click(toggle);
    expect(screen.getByRole("button", { name: "Close" })).toBe(toggle);
  });

  it("marks the Travel link as the current page on /travel", () => {
    mockUsePathname.mockReturnValue("/travel");
    render(<Navbar />);
    expect(screen.getByRole("link", { name: "Travel" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "Experience" })).not.toHaveAttribute("aria-current");
  });

  it("does not mark any link as current on the home page", () => {
    render(<Navbar />);
    expect(screen.getByRole("link", { name: "Travel" })).not.toHaveAttribute("aria-current");
  });

  it("reports the mobile menu state with aria-expanded", () => {
    render(<Navbar />);
    const toggle = screen.getByRole("button", { name: "Menu" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(toggle).toHaveAttribute("aria-controls", "mobile-menu");
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(document.getElementById("mobile-menu")).toBeInTheDocument();
  });

  it("closes the mobile menu on Escape and returns focus to the toggle", () => {
    render(<Navbar />);
    const toggle = screen.getByRole("button", { name: "Menu" });
    fireEvent.click(toggle);
    const lists = screen.getAllByRole("list");
    within(lists[lists.length - 1]).getByRole("link", { name: "Projects" }).focus();

    fireEvent.keyDown(document, { key: "Escape" });

    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(document.getElementById("mobile-menu")).not.toBeInTheDocument();
    expect(toggle).toHaveFocus();
  });

  it("closes the mobile menu when a link in it is clicked", () => {
    render(<Navbar />);
    const toggle = screen.getByRole("button", { name: "Menu" });
    fireEvent.click(toggle);

    const lists = screen.getAllByRole("list");
    const mobileList = lists[lists.length - 1];
    fireEvent.click(within(mobileList).getByRole("link", { name: "Projects" }));

    expect(toggle).toHaveTextContent("Menu");
    expect(screen.getAllByRole("link", { name: "Projects" })).toHaveLength(1);
  });
});
