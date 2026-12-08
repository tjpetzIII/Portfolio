"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type PointerEvent,
} from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
} from "react-simple-maps";
import { travelLocations } from "@/lib/data";
import SectionHeading from "./SectionHeading";

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

// ISO 3166-1 numeric codes used by world-atlas topojson
const COUNTRY_ISO: Record<string, string> = {
  "united states": "840",
  france: "250",
  netherlands: "528",
  italy: "380",
  canada: "124",
  "united kingdom": "826",
  germany: "276",
  spain: "724",
  japan: "392",
  australia: "036",
  brazil: "076",
  mexico: "484",
};

function getCountryId(country: string): string | undefined {
  return COUNTRY_ISO[country.toLowerCase().trim()];
}

const noopSubscribe = () => () => {};

// d3-geo projects marker positions slightly differently on the server and in the
// browser (last-digit float differences), which causes a hydration mismatch.
// Country shapes are fetched client-side anyway, so draw markers client-side too.
function useIsClient() {
  return useSyncExternalStore(noopSubscribe, () => true, () => false);
}

const LABEL_FONT_SIZE = 12;
const LABEL_HEIGHT = 22;
const LABEL_PADDING_X = 8;
// Rough average glyph width of the semibold label font, in em.
const LABEL_CHAR_WIDTH = 0.6;

// Below this width the whole world would shrink to unreadable marker/label sizes,
// so the map keeps this minimum width and scrolls inside its own panel instead.
const MAP_MIN_WIDTH_CLASS = "min-w-[720px]";

function labelWidth(name: string) {
  return Math.ceil(
    name.length * LABEL_FONT_SIZE * LABEL_CHAR_WIDTH + LABEL_PADDING_X * 2,
  );
}

// Touch taps also fire pointer enter/leave; only real hovering should drive the
// highlight so a tap is handled purely by the click toggle.
function isHover(e: PointerEvent<Element>) {
  return e.pointerType !== "touch";
}

export default function Travel() {
  const [hoveredName, setHoveredName] = useState<string | null>(null);
  const [selectedName, setSelectedName] = useState<string | null>(null);
  const isClient = useIsClient();
  const mapScrollRef = useRef<HTMLDivElement>(null);

  // Hover and keyboard focus take priority over the tapped/clicked selection.
  const activeName = hoveredName ?? selectedName;
  const activeLoc = travelLocations.find((l) => l.name === activeName);
  const highlightedId = activeLoc ? getCountryId(activeLoc.country) : undefined;

  const toggleSelected = (name: string) =>
    setSelectedName((current) => (current === name ? null : name));

  // On phones the map scrolls sideways inside its panel: bring the active
  // marker into view so its label is never off-screen.
  useEffect(() => {
    const scroller = mapScrollRef.current;
    if (!scroller || !activeName || scroller.scrollWidth <= scroller.clientWidth) {
      return;
    }
    const marker = Array.from(
      scroller.querySelectorAll<SVGElement>("[data-marker]"),
    ).find((el) => el.dataset.marker === activeName);
    if (!marker) return;
    const box = scroller.getBoundingClientRect();
    const dot = marker.getBoundingClientRect();
    const margin = 48;
    if (dot.left < box.left + margin || dot.right > box.right - margin) {
      scroller.scrollTo?.({
        left: scroller.scrollLeft + (dot.left + dot.width / 2) - (box.left + box.width / 2),
        behavior: "smooth",
      });
    }
  }, [activeName]);

  return (
    <section id="travel" className="pt-28 pb-20">
      <div className="max-w-5xl mx-auto px-4">
        {/* Travel is its own page, so its heading is the page's h1. */}
        <SectionHeading title="Travel" level={1} />
        <p className="-mt-4 text-lg leading-relaxed max-w-[60ch]">
          Places I&apos;ve been lucky enough to explore. Always planning the
          next trip.
        </p>

        <div className="mt-8 bg-card border border-border rounded-lg overflow-hidden">
          <div ref={mapScrollRef} className="overflow-x-auto">
            <div className={MAP_MIN_WIDTH_CLASS}>
              <ComposableMap
                projectionConfig={{ scale: 147, center: [0, 10] }}
                style={{ width: "100%", height: "auto" }}
                role="img"
                aria-label={`World map marking places I've traveled: ${travelLocations
                  .map((l) => `${l.name}, ${l.country}`)
                  .join("; ")}.`}
              >
                <Geographies geography={geoUrl}>
                  {({ geographies }) =>
                    geographies.map((geo) => {
                      const isHighlighted =
                        highlightedId !== undefined &&
                        String(geo.id) === highlightedId;
                      return (
                        <Geography
                          key={geo.rsmKey}
                          geography={geo}
                          // The library makes every country a tab stop; the map is decorative
                          // for keyboard users (the list below has every place).
                          tabIndex={-1}
                          // Hover colour comes from .map-country in globals.css.
                          className={isHighlighted ? "map-country is-highlighted" : "map-country"}
                        />
                      );
                    })
                  }
                </Geographies>
                {/* Pass 1: all dots */}
                {isClient && travelLocations.map((loc) => (
                  <Marker key={loc.name} coordinates={loc.coordinates}>
                    <g
                      data-marker={loc.name}
                      style={{ cursor: "pointer" }}
                      onPointerEnter={(e) => isHover(e) && setHoveredName(loc.name)}
                      onPointerLeave={(e) => isHover(e) && setHoveredName(null)}
                      onClick={() => toggleSelected(loc.name)}
                    >
                      {/* Invisible larger target so a fingertip can hit the dot. */}
                      <circle r={16} fill="transparent" />
                      <circle
                        r={activeName === loc.name ? 8 : 6}
                        fill="var(--accent-secondary)"
                        stroke="var(--card)"
                        strokeWidth={1.5}
                      />
                    </g>
                  </Marker>
                ))}
                {/* Pass 2: active label rendered last so it's always on top */}
                {isClient && travelLocations.map((loc) => {
                  if (activeName !== loc.name) return null;
                  const width = labelWidth(loc.name);
                  return (
                    <Marker key={`label-${loc.name}`} coordinates={loc.coordinates}>
                      <g transform={`translate(${-width / 2}, -36)`} pointerEvents="none">
                        <rect
                          width={width}
                          height={LABEL_HEIGHT}
                          rx={4}
                          fill="var(--foreground)"
                        />
                        <text
                          x={width / 2}
                          y={LABEL_HEIGHT / 2 + LABEL_FONT_SIZE * 0.35}
                          textAnchor="middle"
                          style={{
                            fontSize: `${LABEL_FONT_SIZE}px`,
                            fill: "var(--background)",
                            fontFamily: "inherit",
                            fontWeight: 600,
                          }}
                        >
                          {loc.name}
                        </text>
                      </g>
                    </Marker>
                  );
                })}
              </ComposableMap>
            </div>
          </div>
        </div>

        <ul className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
          {travelLocations.map((loc) => (
            <li
              key={loc.name}
              className={`relative flex items-start gap-3 border-t-2 pt-3 ${
                activeName === loc.name ? "border-accent-secondary" : "border-border"
              }`}
              onPointerEnter={(e) => isHover(e) && setHoveredName(loc.name)}
              onPointerLeave={(e) => isHover(e) && setHoveredName(null)}
            >
              <svg
                className="w-4 h-4 shrink-0 mt-0.5 text-accent-secondary"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
              </svg>
              <div>
                <h2 className="font-display text-xl font-bold leading-tight">
                  {/* The button's ::after stretches over the whole list item, so the
                      entire card is the tap target while the heading stays a heading. */}
                  <button
                    type="button"
                    aria-pressed={selectedName === loc.name}
                    className="text-left cursor-pointer after:absolute after:inset-0 after:content-['']"
                    onClick={() => toggleSelected(loc.name)}
                    onFocus={() => setHoveredName(loc.name)}
                    onBlur={() => setHoveredName(null)}
                  >
                    {loc.name}
                  </button>
                </h2>
                <p className="text-muted text-sm">{loc.country}</p>
                {loc.note && (
                  <p className="text-muted text-sm mt-1 leading-relaxed">
                    {loc.note}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
