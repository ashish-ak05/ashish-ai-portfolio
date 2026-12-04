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
          backgroundColor: "#111110",
          backgroundImage:
            "radial-gradient(#EDEDEC 0.8px, transparent 0.8px)",
          backgroundSize: "24px 24px",
          padding: "48px",
          color: "#EDEDEC",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            backgroundColor: "#181817",
            border: "1px solid #2A2A28",
            borderRadius: "20px",
            padding: "44px 48px",
          }}
        >
          {/* Top Header */}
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
                  borderRadius: "8px",
                  backgroundColor: "#222220",
                  border: "1px solid #2A2A28",
                  color: "#F59E0B",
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
                  color: "#EDEDEC",
                }}
              >
                <span>ashish</span>
                <span style={{ color: "#F59E0B" }}>.dev</span>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "8px 16px",
                borderRadius: "9999px",
                backgroundColor: "#222220",
                border: "1px solid #2A2A28",
                color: "#9C9B95",
                fontSize: "16px",
                fontWeight: 500,
              }}
            >
              <div
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "9999px",
                  backgroundColor: "#F59E0B",
                }}
              />
              <span>New Delhi, India • IST</span>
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
                fontSize: "20px",
                fontWeight: 600,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: "#F59E0B",
              }}
            >
              {personal.role}
            </div>

            <div
              style={{
                display: "flex",
                fontSize: "68px",
                fontWeight: 700,
                letterSpacing: "-0.03em",
                lineHeight: 1.05,
                color: "#EDEDEC",
              }}
            >
              {personal.name}
            </div>

            <div
              style={{
                display: "flex",
                fontSize: "24px",
                lineHeight: 1.4,
                color: "#9C9B95",
                maxWidth: "920px",
              }}
            >
              B.Tech CSE (May 2026, BVCOE New Delhi) • DRDO SSPL Intern •
              Full-stack web apps &amp; practical AI tools.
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
              borderTop: "1px solid #2A2A28",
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
                    padding: "8px 16px",
                    borderRadius: "8px",
                    backgroundColor: idx === 0 ? "rgba(245, 158, 11, 0.14)" : "#222220",
                    border:
                      idx === 0
                        ? "1px solid rgba(245, 158, 11, 0.4)"
                        : "1px solid #2A2A28",
                    color: idx === 0 ? "#F59E0B" : "#EDEDEC",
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
                color: "#F59E0B",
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
