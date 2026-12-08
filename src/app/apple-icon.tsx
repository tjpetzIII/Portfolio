import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// iOS home-screen icon: same "TP" monogram as icon.svg.
export default async function AppleIcon() {
  const heavyFont = await readFile(join(process.cwd(), "src/assets/fonts/ArchivoBlack-Regular.ttf"));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(to bottom, #232a34 50%, #1a1f27 50%)",
          color: "#f4f1e6",
          position: "relative",
          fontSize: 100,
          fontFamily: "Archivo Black",
          letterSpacing: -4,
        }}
      >
        TP
        <div style={{ position: "absolute", left: 0, right: 0, top: 89, height: 3, background: "#e8ecf0", opacity: 0.55 }} />
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Archivo Black", data: heavyFont, style: "normal", weight: 400 }],
    },
  );
}
