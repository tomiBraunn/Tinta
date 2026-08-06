import type { Metadata } from "next"
import { Playfair_Display, Source_Serif_4, PT_Mono } from "next/font/google"
import "./globals.css"
import Navbar from "@/components/Navbar"
import { LanguageProvider } from "@/components/LanguageProvider"
import { ThemeProvider } from "@/components/ThemeProvider"

const display = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700", "800"],
})

const primary = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-primary",
  weight: ["300", "400", "600", "700"],
})

const mono = PT_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400"],
})

export const metadata: Metadata = {
  title: "Tinta — Live Polls",
  description: "Create, vote and follow results in real time",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${primary.variable} ${mono.variable}`}>
      <body className="antialiased min-h-screen">
        <LanguageProvider>
          <ThemeProvider>
            <Navbar />
            <main>{children}</main>
          </ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  )
}
