import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Document } from "@/components/layout/Document";
import { siteOrigin } from "@/lib/metadata";

// Only what every page shares, the 404 included. Each page sets its own title,
// description, canonical and share image, so the 404 doesn't inherit the home
// page's canonical.
export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  icons: { icon: "/icon.png" },
};

export default function Layout({ children }: { children: ReactNode }) {
  return <Document>{children}</Document>;
}
