import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Vibez — systems chaos engineer",
  description: "i break things then build them faster. rust • ts • go • chaos",
  openGraph: {
    title: "Vibez — systems chaos engineer",
    description: "i break things then build them faster. rust • ts • go • chaos",
  },
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-black text-white selection:bg-violet-500/30">
        <div className="noise-overlay" />
        {children}
      </body>
    </html>
  )
}
