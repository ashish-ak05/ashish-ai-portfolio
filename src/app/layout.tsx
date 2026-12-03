import type { Metadata } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import { EngineeringBackground } from "@/components/portfolio/EngineeringBackground";
import { ThemeProvider } from "@/components/theme-provider";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

function resolveMetadataBase(): URL {
  const rawUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : undefined) ??
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined) ??
    "http://localhost:3000";

  return new URL(rawUrl);
}

const fullTitle = `${PORTFOLIO_DATA.personal.name} — ${PORTFOLIO_DATA.personal.role}`;

export const metadata: Metadata = {
  metadataBase: resolveMetadataBase(),
  title: fullTitle,
  description: PORTFOLIO_DATA.personal.tagline,
  keywords: [
    "Ashish Kumar",
    "Full-Stack Software Engineer",
    "AI Systems Builder",
    "DRDO SSPL Intern",
    "BVCOE New Delhi",
    "Next.js",
    "Convex",
    "Gemini AI",
    "n8n",
    "TypeScript",
    "System Design Portfolio",
  ],
  authors: [{ name: PORTFOLIO_DATA.personal.name, url: PORTFOLIO_DATA.personal.contact.github }],
  creator: PORTFOLIO_DATA.personal.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: `${PORTFOLIO_DATA.personal.name} — Engineering Portfolio`,
    title: fullTitle,
    description: PORTFOLIO_DATA.personal.tagline,
  },
  twitter: {
    card: "summary_large_image",
    title: fullTitle,
    description: PORTFOLIO_DATA.personal.tagline,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="relative min-h-full flex flex-col bg-background text-foreground font-sans">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <EngineeringBackground />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
