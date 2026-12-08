import { ImageResponse } from "next/og";
import { getAllPosts, getPostBySlug } from "@/lib/posts";

export const alt = "Kahkashan Businessmen Services Blog Guide";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  const title = post?.title ?? "Dubai Business & Legal Insights";
  const category = post?.category ?? "UAE Business Guide";
  const location = post?.location ?? "Karama, Dubai, UAE";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background: "linear-gradient(135deg, #101012 0%, #1a1a1f 55%, #141416 100%)",
          color: "#f8f6f0",
          border: "2px solid rgba(173, 133, 54, 0.35)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "10px 20px",
              borderRadius: "999px",
              background: "rgba(173, 133, 54, 0.16)",
              border: "1px solid rgba(173, 133, 54, 0.5)",
              color: "#d9b878",
              fontSize: 22,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
            }}
          >
            {category}
          </div>
          <div
            style={{
              fontSize: 22,
              color: "rgba(248, 246, 240, 0.72)",
            }}
          >
            {location}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            marginTop: "24px",
            marginBottom: "24px",
          }}
        >
          <div
            style={{
              fontSize: title.length > 68 ? 46 : 54,
              fontWeight: 800,
              lineHeight: 1.15,
              color: "#ffffff",
            }}
          >
            {title}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(173, 133, 54, 0.3)",
            paddingTop: "24px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 26, fontWeight: 800, color: "#ad8536", letterSpacing: "0.1em" }}>
              KAHKASHAN
            </div>
            <div style={{ fontSize: 16, color: "rgba(248, 246, 240, 0.65)", letterSpacing: "0.2em" }}>
              BUSINESSMEN SERVICES L.L.C
            </div>
          </div>
          <div style={{ fontSize: 20, color: "#d9b878", fontWeight: 600 }}>
            www.kahkashan.ae
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
