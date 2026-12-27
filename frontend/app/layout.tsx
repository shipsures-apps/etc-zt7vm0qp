import type { Metadata } from "next";
import type { ReactNode } from "react";

import { pageLocale } from "@/lib/request";
import "./styles.css";

export const metadata: Metadata = { 
  title: "STYLIEN | Affordable Premium Fashion",
  description: "Discover affordable premium fashion at STYLIEN. Editorially curated clothing for the modern wardrobe."
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={await pageLocale()}>
      <body>{children}</body>
    </html>
  );
}