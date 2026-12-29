import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "Saad Ahmed — Software Engineer",
  description:
    "Explore Saad Ahmed’s projects in systems programming, AI, games and web development. Computer science at FAST-NUCES Islamabad.",
};

// Apply the saved color scheme before the browser paints the first frame.
const initialTheme = `try {
  if (localStorage.getItem("saad-theme") === "light") document.documentElement.dataset.theme = "light";
} catch {}`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: initialTheme }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
