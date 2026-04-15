import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Frontend Technical Assessment - Nguyễn Nhật Long",
  description: "Frontend Technical Assessment",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <div className="flex gap-6 max-w-4xl mx-auto w-full py-2 px-4 sm:px-0">
          <Link href="/">Dashboard</Link>
          <Link href="/next">Next page</Link>
        </div>
        <main className="flex-1 flex flex-col bg-[#0d1117] px-4 py-10 text-white">
          {children}
        </main>
      </body>
    </html>
  );
}
