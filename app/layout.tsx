import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Image from "next/image";
import logo from "../public/main-logo.png";
import Sidebar from "./components/Sidebar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dashboard EXCELLENT",
  description: "Dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-dvh">
      <body className="min-h-dvh bg-[#2A2A26] text-white flex flex-col pb-10">
        <div className="px-5 pr-10 py-4">
          <Image src={logo} alt="EXCELLENT" priority />
        </div>

        <main className="flex-1 min-h-0 px-5 pr-10 flex gap-4">
          <Sidebar />

          <div className="flex-1 min-h-0 overflow-auto">{children}</div>
        </main>
      </body>
    </html>
  );
}
