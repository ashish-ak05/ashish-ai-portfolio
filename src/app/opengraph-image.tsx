import { ImageResponse } from "next/og";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export const alt = `${PORTFOLIO_DATA.personal.name} — ${PORTFOLIO_DATA.personal.role}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const HIGHLIGHTS = [
  "DRDO SSPL Intern",
  "Next.js",
  "Convex",
  "Gemini AI",
] as const;

export default function OpenGraphImage() {
  const { personal } = PORTFOLIO_DATA;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#09090B",
          backgroundImage:
            "radial-gradient(circle at 18% 15%, rgba(16, 185, 129, 0.18), transparent 45%), radial-gradient(circle at 85% 80%, rgba(6, 182, 212, 0.16), transparent 45%), linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 100% 100%, 48px 48px, 48px 48px",
          padding: "48px",
          color: "#FAFAFA",
          fontFamily: "sans-serif",
        }}
      >
        {/* Outer Obsidian Engineering Frame */}
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            backgroundColor: "rgba(17, 17, 19, 0.92)",
            border: "1px solid #27272A",
            borderRadius: "24px",
            padding: "44px 48px",
          }}
        >
          {/* Top Terminal Bar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "36px",
                  height: "36px",
                  borderRadius: "10px",
                  backgroundColor: "rgba(16, 185, 129, 0.14)",
                  border: "1px solid rgba(16, 185, 129, 0.4)",
                  color: "#10B981",
                  fontSize: "18px",
                  fontWeight: 700,
                }}
              >
                {">_"}
              </div>
              <div
                style={{
                  display: "flex",
                  fontSize: "22px",
                  fontWeight: 600,
                  color: "#FAFAFA",
                }}
              >
                <span>ashish</span>
                <span style={{ color: "#10B981" }}>.dev</span>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "8px 16px",
                borderRadius: "9999px",
                backgroundColor: "rgba(6, 182, 212, 0.1)",
                border: "1px solid rgba(6, 182, 212, 0.35)",
                color: "#67E8F9",
                fontSize: "16px",
                fontWeight: 500,
              }}
            >
              <div
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "9999px",
                  backgroundColor: "#10B981",
                }}
              />
              <span>AI-Native System Design Portfolio</span>
            </div>
          </div>

          {/* Center Identity */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "16px",
            }}
          >
            <div
              style={{
                display: "flex",
                fontSize: "22px",
                fontWeight: 600,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#10B981",
              }}
            >
              {personal.role}
            </div>

            <div
              style={{
                display: "flex",
                fontSize: "72px",
                fontWeight: 700,
                letterSpacing: "-0.03em",
                lineHeight: 1.05,
                color: "#FAFAFA",
              }}
            >
              {personal.name}
            </div>

            <div
              style={{
                display: "flex",
                fontSize: "24px",
                lineHeight: 1.4,
                color: "#A1A1AA",
                maxWidth: "920px",
              }}
            >
              B.Tech CSE &apos;26 (BVCOE New Delhi) • Architecting real-time
              full-stack systems, decoupled n8n workflows &amp; Gemini AI pipelines.
            </div>
          </div>

          {/* Bottom Highlights */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
              paddingTop: "24px",
              borderTop: "1px solid #27272A",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
              }}
            >
              {HIGHLIGHTS.map((item, idx) => (
                <div
                  key={item}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "8px 16px",
                    borderRadius: "10px",
                    backgroundColor:
                      idx === 0
                        ? "rgba(16, 185, 129, 0.14)"
                        : "rgba(255, 255, 255, 0.04)",
                    border:
                      idx === 0
                        ? "1px solid rgba(16, 185, 129, 0.4)"
                        : "1px solid #27272A",
                    color: idx === 0 ? "#6EE7B7" : "#E4E4E7",
                    fontSize: "18px",
                    fontWeight: 500,
                  }}
                >
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div
              style={{
                display: "flex",
                fontSize: "17px",
                color: "#06B6D4",
              }}
            >
              github.com/ashish-ak05
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
