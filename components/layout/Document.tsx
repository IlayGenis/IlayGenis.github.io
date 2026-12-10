import type { ReactNode } from "react";
import { Inter, JetBrains_Mono } from "next/font/google";
import "@/app/globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export function Document({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${mono.variable}`}
    >
      <body>
        {/* Points agents to /llms.txt (llmstxt.org v2.1). React hoists this
            <link> into <head>; the Metadata API has no field for rel=describedby. */}
        <link rel="describedby" href="/llms.txt" />
        {children}
      </body>
    </html>
  );
}
