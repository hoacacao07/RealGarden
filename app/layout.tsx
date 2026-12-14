import type { Metadata, Viewport } from "next";
import { Figtree } from "next/font/google";

import { AlertBanner } from "@/components/alerts/alert-banner";
import { ChatLauncher } from "@/components/assistant/chat-launcher";
import { InspectorPanel } from "@/components/inspector/inspector-panel";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import "./globals.css";

const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"] });

const SITE_URL = "https://real-garden.vercel.app";
const DESCRIPTION =
  "Plan a Florida garden or balcony in minutes: plants picked for your address, a shopping list, simple weekly care, " +
  "live weather alerts and a Garden AI assistant. Winner at MLH HackJam 2026.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "RealGarden · Florida garden planner", template: "%s · RealGarden" },
  description: DESCRIPTION,
  applicationName: "RealGarden",
  keywords: ["Florida native plants", "garden planner", "balcony garden", "weather alerts", "UF/IFAS", "Garden AI", "pollinator garden"],
  category: "lifestyle",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "RealGarden",
    title: "RealGarden · Florida garden planner",
    description: DESCRIPTION,
    locale: "en_US",
  },
  twitter: { card: "summary", title: "RealGarden · Florida garden planner", description: DESCRIPTION },
};

export const viewport: Viewport = { themeColor: "#2f6b4f" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${figtree.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col overflow-x-clip">
        <SiteHeader />
        <AlertBanner />
        <main id="main" className="flex-1">{children}</main>
        <SiteFooter />
        <InspectorPanel />
        <ChatLauncher />
      </body>
    </html>
  );
}
