import { ImageResponse } from "next/og";
import React from "react";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    React.createElement(
      "div",
      {
        style: {
          width: 32,
          height: 32,
          borderRadius: 8,
          background: "linear-gradient(135deg, #00E5FF, #8B5CF6)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 18,
          fontWeight: 700,
          color: "#030712",
        },
      },
      "B"
    ),
    { ...size }
  );
}
