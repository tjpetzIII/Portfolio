import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/lib/data";
import { GOOGLE_COLORS, siteTitle } from "@/lib/site";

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

  let colorIndex = 0;
  const letters = profile.name.split("").map((char, i) => {
    if (char === " ") return <span key={i} style={{ width: 30 }} />;
    const color = GOOGLE_COLORS[colorIndex++ % GOOGLE_COLORS.length];
    return (
      <span key={i} style={{ color }}>
        {char}
      </span>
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
          background: "#ffffff",
          color: "#000000",
          fontFamily: "Noto Sans",
          borderTop: "16px solid #3366cc",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 48 }}>
          <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <div style={{ display: "flex", fontSize: 92, fontFamily: "Archivo Black", lineHeight: 1.1 }}>
              {letters}
            </div>
            <div style={{ display: "flex", fontSize: 44, fontFamily: "Archivo Black", color: "#555555", marginTop: 12 }}>
              {profile.title}
            </div>
          </div>
          <img src={photoSrc} width={220} height={220} alt="" style={{ objectFit: "cover" }} />
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#555555", marginTop: 40, lineHeight: 1.4 }}>
          {profile.bio}
        </div>
        <div style={{ display: "flex", alignItems: "center", fontSize: 28, color: "#555555", marginTop: 32 }}>
          <div style={{ width: 18, height: 18, borderRadius: 9, background: "#cc0000", marginRight: 14 }} />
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
