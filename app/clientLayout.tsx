"use client"

import type React from "react"

import { AnimatePresence } from "framer-motion"
import "./globals.css"

export const ClientLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <AnimatePresence mode="wait" initial={false}>
      {children}
    </AnimatePresence>
  )
}

