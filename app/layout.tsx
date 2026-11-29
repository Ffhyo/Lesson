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
  title: "Lesson - Online Learning Platform",
  description: "Lesson is an online learning platform for students and teachers.",
  keywords: [
    "Lesson",
    "online learning",
    "education",
    "students",
    "teachers",
    "learning platform",
  ],
  verification: {
    google: "3GifoxqixOL7aNFK-hxT7EYa_x2QpJnJOgeNoIM-HvE",
  },
};
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
