import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { cormorantGaramond, dmSans } from "./fonts";
import { LoadingScreen } from "@/components/LoadingScreen";
import { SmoothScroll } from "@/components/SmoothScroll";
import { AnnouncementBar } from "@/components/navigation/AnnouncementBar";
import { Header } from "@/components/navigation/Header";
import { SiteFooter } from "@/components/home/SiteFooter";

export const metadata: Metadata = {
  title: {
    default: "House of Nooranaa | Luxury Jewellery",
    template: "%s | House of Nooranaa",
  },
  description:
    "House of Nooranaa — fine jewellery, designed to be worn every day and kept for years.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${cormorantGaramond.variable}`}
    >
      <body>
        <SmoothScroll>
          <LoadingScreen />
          <AnnouncementBar />
          <Header />
          <main>{children}</main>
          <SiteFooter />
        </SmoothScroll>
      </body>
    </html>
  );
}
