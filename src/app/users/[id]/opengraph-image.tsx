import { ImageResponse } from "next/og";
import { getUser } from "@/data/users";

export const alt = "User detail — AI-Ready Next.js Starter";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await getUser(id);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 24, opacity: 0.6, marginBottom: 24 }}>
          AI-Ready Next.js Starter
        </div>
        <div style={{ fontSize: 72, fontWeight: 700, marginBottom: 16 }}>
          {user?.name ?? "User not found"}
        </div>
        {user?.email && (
          <div style={{ fontSize: 32, opacity: 0.8 }}>{user.email}</div>
        )}
        {user?.phone && (
          <div style={{ fontSize: 24, opacity: 0.6, marginTop: 16 }}>
            {user.phone}
          </div>
        )}
      </div>
    ),
    size,
  );
}