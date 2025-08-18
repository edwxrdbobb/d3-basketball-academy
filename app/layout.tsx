import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import Header from "@/components/Header"
import Footer from "@/components/Footer"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "D3 Basketball Academy - Empowering Champions from Sierra Leone",
  description:
    "Youth-driven sports development center in Freetown, Sierra Leone. Basketball training, academic support, and life mentorship for ages 6-21.",
  keywords: "basketball, academy, Sierra Leone, youth sports, training, education",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <Header />
            {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
 