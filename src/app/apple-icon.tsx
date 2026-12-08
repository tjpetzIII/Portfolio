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
          background: "#ffffff",
          fontSize: 100,
          fontFamily: "Archivo Black",
          letterSpacing: -4,
        }}
      >
        <span style={{ color: "#3366cc" }}>T</span>
        <span style={{ color: "#cc0000" }}>P</span>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Archivo Black", data: heavyFont, style: "normal", weight: 400 }],
    },
  );
}
