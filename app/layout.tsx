import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { ClientLayout } from "./clientLayout"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "NGO Connect | Connecting Donors with Impactful Organizations",
  description:
    "NGO Connect brings together donors and organizations committed to creating positive change. Find, learn about, and support causes you care about.",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  )
}



import './globals.css'