import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Home-screen / bookmark icon — the "VKM" mark on the copper brand chip.
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#c66a3c",
          borderRadius: 40,
          color: "#141416",
          fontSize: 74,
          fontWeight: 700,
          letterSpacing: -3,
          fontFamily: "sans-serif",
        }}
      >
        VKM
      </div>
    ),
    { ...size }
  );
}
