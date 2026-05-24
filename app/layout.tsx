import type { Metadata, Viewport } from "next"
import { Nunito } from "next/font/google"
import "./globals.css"

const nunito = Nunito({ 
  subsets: ["latin"],
  variable: "--font-sans",
})

export const metadata: Metadata = {
  title: "Kotoba-chan | AI Word Translator & Dictionary",
  description: "Meet Kotoba-chan, your friendly anime AI assistant who helps you translate words, understand their meanings, and learn with fun examples!",
}

export const viewport: Viewport = {
  themeColor: "#FFF1B5",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${nunito.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
