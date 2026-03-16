import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "OpenClaw — AI Automation That Actually Works",
  description:
    "We build AI agents, automation pipelines, and intelligent systems for your business. " +
    "From chatbots to full autonomous workflows. Results in days, not months.",
  openGraph: {
    title: "OpenClaw — AI Automation That Actually Works",
    description: "AI agents & automation for your business. Results in days, not months.",
    type: "website",
    url: "https://openclaw-services.vercel.app",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "OpenClaw — AI Automation Services",
    description: "We build AI agents and automation pipelines that generate real ROI.",
    images: ["/og.png"],
  },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          backgroundColor: "#0a0a0a",
          color: "#e5e5e5",
        }}
      >
        {children}
      </body>
    </html>
  );
}
