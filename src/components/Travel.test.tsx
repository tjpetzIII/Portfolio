import { fireEvent, render, screen } from "@testing-library/react";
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
    expect(container.querySelectorAll("g.marker circle")).toHaveLength(travelLocations.length);
  });

  it("shows a map label when a location card is hovered", () => {
    render(<Travel />);
    const first = travelLocations[0];
    expect(screen.getAllByText(first.name)).toHaveLength(1);

    fireEvent.mouseEnter(screen.getByText(first.name).closest("div.flex")!);
    expect(screen.getAllByText(first.name)).toHaveLength(2);

    fireEvent.mouseLeave(screen.getByText(first.name, { selector: "p" }).closest("div.flex")!);
    expect(screen.getAllByText(first.name)).toHaveLength(1);
  });
});
