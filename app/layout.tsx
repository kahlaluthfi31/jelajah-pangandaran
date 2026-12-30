import type React from "react"
import type { Metadata } from "next"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "Jelajah Pangandaran — Temukan Cerita Liburanmu",
  description: "Contoh konsep website agen wisata lokal Pangandaran dengan paket petualangan, pantai, dan alam.",
  generator: "Proyek contoh",
  icons: {
    icon: "/favicon.ico",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id">
      <body>
        <Suspense fallback={null}>{children}</Suspense>
      </body>
    </html>
  )
}
