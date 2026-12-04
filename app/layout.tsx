// src/app/layout.tsx
import type { Metadata } from "next";
import { Suspense } from "react";
import { Anton, Manrope } from "next/font/google";
import "@/styles/colors.css";
import "@/styles/motion.css";
import "./globals.css";
import { api } from "@/lib/api";
import SmoothScroll from "@/components/elements/SmoothScroll";
import Header from "@/components/fragments/Header";
import Footer from "@/components/fragments/Footer";
import HideOnDashboard from "@/components/elements/HideOnDashboard";

// Ganti Anton dengan Mango Grotesque via next/font/local kalau kamu punya filenya
const display = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
});
const body = Manrope({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "Rio Ragil — Creative Developer",
  description: "Portfolio creative developer.",
};

// Header & Footer mengambil data dari /api/v1/profile, jadi dibungkus Suspense masing-masing
async function SiteHeader() {
  const profile = await api.profile();
  return (
    <Header
      location={profile.location}
      coords={profile.coords}
      timezone={profile.timezone}
    />
  );
}

async function SiteFooter() {
  const profile = await api.profile();
  return <Footer profile={profile} />;
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${display.variable} ${body.variable}`}>
      <body>
        <SmoothScroll>
          <Suspense fallback={null}>
            <HideOnDashboard>
              <SiteHeader />
            </HideOnDashboard>
          </Suspense>

          <main>{children}</main>

          <Suspense fallback={null}>
            <HideOnDashboard>
              <SiteFooter />
            </HideOnDashboard>
          </Suspense>
        </SmoothScroll>
      </body>
    </html>
  );
}
