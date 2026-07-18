import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

// Browser-tab favicon — the "VKM" mark on the copper brand chip,
// matching the top-left nav logo.
export default function Icon() {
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
          borderRadius: 7,
          color: "#141416",
          fontSize: 13,
          fontWeight: 700,
          letterSpacing: -0.5,
          fontFamily: "sans-serif",
        }}
      >
        VKM
      </div>
    ),
    { ...size }
  );
}
