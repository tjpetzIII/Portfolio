import { act, fireEvent, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import Travel from "./Travel";
import { travelLocations } from "@/lib/data";

// react-simple-maps fetches topojson and needs SVG layout APIs jsdom lacks,
// so render lightweight stand-ins that keep the marker structure.
jest.mock("react-simple-maps", () => ({
  ComposableMap: ({ children, ...props }: { children: ReactNode }) => (
    <svg {...props}>{children}</svg>
  ),
  Geographies: ({ children }: { children: (args: { geographies: unknown[] }) => ReactNode }) => (
    <g>{children({ geographies: [] })}</g>
  ),
  Geography: () => null,
  Marker: ({ children }: { children: ReactNode }) => <g className="marker">{children}</g>,
}));

describe("Travel", () => {
  it("renders the section heading and intro", () => {
    render(<Travel />);
    expect(screen.getByRole("heading", { level: 1, name: "Travel" })).toBeInTheDocument();
    expect(screen.getByText(/always planning the next trip/i)).toBeInTheDocument();
  });

  it("renders a card for every location with its country", () => {
    render(<Travel />);
    for (const loc of travelLocations) {
      expect(screen.getByText(loc.name)).toBeInTheDocument();
    }
    const countries = new Set(travelLocations.map((l) => l.country));
    for (const country of countries) {
      expect(screen.getAllByText(country)).toHaveLength(
        travelLocations.filter((l) => l.country === country).length,
      );
    }
  });

  it("renders notes for locations that have them", () => {
    render(<Travel />);
    for (const loc of travelLocations) {
      if (loc.note) expect(screen.getByText(loc.note)).toBeInTheDocument();
    }
  });

  it("gives the map a text alternative naming every location", () => {
    render(<Travel />);
    const map = screen.getByRole("img", { name: /world map marking places i've traveled/i });
    for (const loc of travelLocations) {
      expect(map.getAttribute("aria-label")).toContain(loc.name);
    }
  });

  it("renders one map marker per location", () => {
    const { container } = render(<Travel />);
    expect(container.querySelectorAll("g.marker [data-marker]")).toHaveLength(travelLocations.length);
  });

  it("lists places as a list with an h2 heading per place", () => {
    render(<Travel />);
    expect(screen.getAllByRole("listitem")).toHaveLength(travelLocations.length);
    for (const loc of travelLocations) {
      expect(screen.getByRole("heading", { level: 2, name: loc.name })).toBeInTheDocument();
    }
  });

  it("hides the decorative pin icons from assistive tech", () => {
    const { container } = render(<Travel />);
    const pins = container.querySelectorAll("li svg");
    expect(pins).toHaveLength(travelLocations.length);
    pins.forEach((pin) => expect(pin).toHaveAttribute("aria-hidden", "true"));
  });

  it("shows a map label when a location is hovered", () => {
    render(<Travel />);
    const first = travelLocations[0];
    const item = screen.getByRole("heading", { name: first.name }).closest("li")!;
    expect(screen.getAllByText(first.name)).toHaveLength(1);

    fireEvent.pointerEnter(item);
    expect(screen.getAllByText(first.name)).toHaveLength(2);

    fireEvent.pointerLeave(item);
    expect(screen.getAllByText(first.name)).toHaveLength(1);
  });

  it("toggles the label and pressed state when a place is tapped", () => {
    render(<Travel />);
    const first = travelLocations[0];
    const button = screen.getByRole("button", { name: first.name });
    expect(button).toHaveAttribute("aria-pressed", "false");

    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-pressed", "true");
    expect(screen.getAllByText(first.name)).toHaveLength(2);

    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-pressed", "false");
    expect(screen.getAllByText(first.name)).toHaveLength(1);
  });

  it("shows the label while a place has keyboard focus", () => {
    render(<Travel />);
    const first = travelLocations[0];
    const button = screen.getByRole("button", { name: first.name });

    act(() => button.focus());
    expect(screen.getAllByText(first.name)).toHaveLength(2);

    act(() => button.blur());
    expect(screen.getAllByText(first.name)).toHaveLength(1);
  });

  it("does not let touch pointer events change the highlight", () => {
    render(<Travel />);
    const first = travelLocations[0];
    const item = screen.getByRole("heading", { name: first.name }).closest("li")!;

    // jsdom has no PointerEvent, so build one that carries a touch pointerType.
    const touchOver = new MouseEvent("pointerover", { bubbles: true });
    Object.defineProperty(touchOver, "pointerType", { value: "touch" });
    fireEvent(item, touchOver);
    expect(screen.getAllByText(first.name)).toHaveLength(1);
  });

  it("selects a place when its map marker is tapped", () => {
    const { container } = render(<Travel />);
    const first = travelLocations[0];
    const marker = container.querySelector(`[data-marker="${first.name}"]`)!;

    fireEvent.click(marker);
    expect(screen.getByRole("button", { name: first.name })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(screen.getAllByText(first.name)).toHaveLength(2);
  });

  it("sizes the label box to fit the longest place name", () => {
    const { container } = render(<Travel />);
    const longest = travelLocations.reduce((a, b) => (b.name.length > a.name.length ? b : a));
    fireEvent.click(screen.getByRole("button", { name: longest.name }));

    const rect = container.querySelector("svg rect")!;
    // 12px font * 0.6 per char + padding; a fixed 60px box would be far too narrow.
    expect(Number(rect.getAttribute("width"))).toBeGreaterThanOrEqual(longest.name.length * 7);
  });
});
