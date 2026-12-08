import { render, screen, fireEvent } from "@testing-library/react";
import ThemeSwitcher from "./ThemeSwitcher";

const mockMatchMedia = (dark: boolean) => {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: (query: string) => ({
      matches: dark && query.includes("dark"),
      media: query,
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
    }),
  });
};

beforeEach(() => {
  localStorage.clear();
  document.documentElement.removeAttribute("data-theme");
  mockMatchMedia(false);
});

describe("ThemeSwitcher", () => {
  it("renders the toggle button", async () => {
    render(<ThemeSwitcher />);
    const button = await screen.findByRole("button", { name: /switch to/i });
    expect(button).toBeInTheDocument();
  });

  it("says which theme it will switch to", async () => {
    render(<ThemeSwitcher />);
    const button = await screen.findByRole("button", { name: "Switch to dark theme" });
    fireEvent.click(button);
    expect(screen.getByRole("button", { name: "Switch to light theme" })).toBe(button);
  });

  it("is a non-submitting button with decorative icons", async () => {
    render(<ThemeSwitcher />);
    const button = await screen.findByRole("button", { name: /switch to/i });
    expect(button).toHaveAttribute("type", "button");
    expect(button.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  });

  it("uses the foreground colour on hover, not the amber accent", async () => {
    render(<ThemeSwitcher />);
    const button = await screen.findByRole("button", { name: /switch to/i });
    expect(button).toHaveClass("hover:text-foreground");
    expect(button).not.toHaveClass("hover:text-accent-secondary");
  });

  it("does not throw when localStorage is blocked", async () => {
    mockMatchMedia(true);
    const getItem = jest.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new DOMException("blocked", "SecurityError");
    });
    const setItem = jest.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new DOMException("blocked", "SecurityError");
    });
    try {
      render(<ThemeSwitcher />);
      const button = await screen.findByRole("button", { name: "Switch to light theme" });
      expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
      expect(() => fireEvent.click(button)).not.toThrow();
      expect(document.documentElement.getAttribute("data-theme")).toBe("light");
    } finally {
      getItem.mockRestore();
      setItem.mockRestore();
    }
  });

  it("defaults to light theme when no preference is stored", async () => {
    render(<ThemeSwitcher />);
    await screen.findByRole("button", { name: /switch to/i });
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");
  });

  it("defaults to dark theme when system prefers dark", async () => {
    mockMatchMedia(true);
    render(<ThemeSwitcher />);
    await screen.findByRole("button", { name: /switch to/i });
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
  });

  it("toggles theme on click", async () => {
    render(<ThemeSwitcher />);
    const button = await screen.findByRole("button", { name: /switch to/i });
    fireEvent.click(button);
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
    fireEvent.click(button);
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");
  });

  it("persists theme choice to localStorage", async () => {
    render(<ThemeSwitcher />);
    const button = await screen.findByRole("button", { name: /switch to/i });
    fireEvent.click(button);
    expect(localStorage.getItem("theme")).toBe("dark");
  });

  it("restores stored theme on mount", async () => {
    localStorage.setItem("theme", "dark");
    render(<ThemeSwitcher />);
    await screen.findByRole("button", { name: /switch to/i });
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
  });
});
