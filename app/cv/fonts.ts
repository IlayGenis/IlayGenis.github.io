import localFont from "next/font/local";

// Static (non-variable) cuts for the printed CV only. Chrome writes variable
// fonts into a PDF as Type 3 glyphs, which some ATS parsers handle poorly; the
// static files below embed as TrueType with a Unicode map. The site itself
// keeps the variable fonts from next/font/google (components/layout/Document.tsx).
// Files and licenses: app/cv/fonts/, unmodified from the official releases
// (Inter 4.1, JetBrains Mono 2.304).
export const cvSans = localFont({
  src: [
    { path: "./fonts/Inter-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Inter-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/Inter-SemiBold.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-cv-sans",
  display: "block",
});

export const cvMono = localFont({
  src: [
    { path: "./fonts/JetBrainsMono-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/JetBrainsMono-Medium.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-cv-mono",
  display: "block",
});
