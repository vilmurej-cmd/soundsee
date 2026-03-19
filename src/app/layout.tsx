import type { Metadata } from "next";import "./globals.css";
export const metadata: Metadata = { title: "SOUND SEE — AI Audio Describer", description: "Point. Listen. See the world through sound." };
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="en" className="h-full"><body className="min-h-full flex flex-col font-sans text-[20px]">{children}</body></html>; }
