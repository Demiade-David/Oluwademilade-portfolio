import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Oluwademilade David | Developer",
  description:
    "Portfolio of Oluwademilade David, a young software developer creating thoughtful web experiences from Nigeria.",
  keywords:
    "developer, portfolio, web development, React, Next.js, frontend, backend",
  authors: [{ name: "Oluwademilade David" }],
  openGraph: {
    title: "Oluwademilade David | Software Developer",
    description:
      "Passionate software developer building responsive web applications",
    type: "website",
  },
};

interface LayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: LayoutProps) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#020617" />
      </head>
      <body className="min-h-full">
        {children}
      </body>
    </html>
  );
}
