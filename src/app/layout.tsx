import type { Metadata } from "next";import "./globals.css";
export const metadata: Metadata = { title: "SMART MONEY — AI Financial Coach", description: "The financial coach who actually explains things." };
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="en" className="h-full antialiased"><body className="min-h-full flex flex-col bg-[#0F172A] text-[#F8FAFC] font-sans">{children}</body></html>; }
