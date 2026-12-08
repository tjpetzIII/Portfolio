import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/lib/data";
import { siteTitle } from "@/lib/site";

export const alt = siteTitle;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Share image for social link previews, styled like the Hero section.
export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), "public/images/personalPicture.png"));
  const photoSrc = `data:image/png;base64,${photo.toString("base64")}`;
  const heavyFont = await readFile(join(process.cwd(), "src/assets/fonts/ArchivoBlack-Regular.ttf"));
  // Passing custom fonts replaces next/og's built-in default, so add it back for body text.
  const bodyFont = await readFile(
    join(process.cwd(), "node_modules/next/dist/compiled/@vercel/og/noto-sans-v27-latin-regular.ttf"),
  );

  // Split-flap tiles, matching the Hero's departure-board name.
  const letters = profile.name.toUpperCase().split("").map((char, i) => {
    if (char === " ") return <div key={i} style={{ width: 28 }} />;
    return (
      <div
        key={i}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: 66,
          height: 96,
          marginRight: 6,
          borderRadius: 6,
          background: "linear-gradient(to bottom, #232a34 50%, #1a1f27 50%)",
          color: "#f4f1e6",
          position: "relative",
        }}
      >
        {char}
        <div style={{ position: "absolute", left: 0, right: 0, top: 47, height: 2, background: "#e8ecf0", opacity: 0.55 }} />
      </div>
    );
  });

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 96px",
          background: "#e8ecf0",
          color: "#141a22",
          fontFamily: "Noto Sans",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 48 }}>
          <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <div style={{ display: "flex", fontSize: 64, fontFamily: "Archivo Black", lineHeight: 1 }}>
              {letters}
            </div>
            <div style={{ display: "flex", fontSize: 44, fontFamily: "Archivo Black", color: "#55606e", marginTop: 24 }}>
              {profile.title}
            </div>
          </div>
          <img src={photoSrc} width={220} height={220} alt="" style={{ objectFit: "cover", borderRadius: 8 }} />
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#55606e", marginTop: 40, lineHeight: 1.4 }}>
          {profile.bio}
        </div>
        <div style={{ display: "flex", alignItems: "center", fontSize: 28, color: "#55606e", marginTop: 32 }}>
          <div style={{ width: 18, height: 18, borderRadius: 9, background: "#e3a008", marginRight: 14 }} />
          {profile.location}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Noto Sans", data: bodyFont, style: "normal", weight: 400 },
        { name: "Archivo Black", data: heavyFont, style: "normal", weight: 400 },
      ],
    },
  );
}
