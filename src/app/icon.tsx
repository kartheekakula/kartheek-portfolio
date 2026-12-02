import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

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
          backgroundColor: "#EFEBE3",
        }}
      >
        {/* Accent square dot */}
        <div
          style={{
            width: "14px",
            height: "14px",
            backgroundColor: "#E85002",
          }}
        />
      </div>
    ),
    {
      ...size,
    }
  );
}
