"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function SiteNavbar() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="container mx-auto flex items-center justify-between px-4 h-auto md:h-14 flex-wrap gap-y-2">
        {/* brand */}
        <Link href="/" className="font-semibold shrink-0">
          AuralGuard
        </Link>

        <div className="hidden md:flex items-center gap-1 flex-nowrap">
          <NavLink href="/" active={pathname === "/"}>
            Home
          </NavLink>
          <NavLink href="/detector" active={pathname?.startsWith("/detector")}>
            Detector
          </NavLink>
          <NavLink href="/about" active={pathname?.startsWith("/about")}>
            About
          </NavLink>
          <NavLink href="/pricing" active={pathname?.startsWith("/pricing")}>
            Pricing
          </NavLink>
          <NavLink href="/contact" active={pathname?.startsWith("/contact")}>
            Contact
          </NavLink>
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button asChild className="ml-2 bg-primary text-primary-foreground">
              <Link href="/detector">Try Now</Link>
            </Button>
          </motion.div>
        </div>

        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-foreground hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          aria-controls="mobile-menu"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((o) => !o)}
        >
          {/* Hamburger / Close icon */}
          {menuOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" className="pointer-events-none" aria-hidden="true">
              <path d="M6 6L18 18M6 18L18 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" className="pointer-events-none" aria-hidden="true">
              <path d="M4 6H20M4 12H20M4 18H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </nav>

      <motion.div
        id="mobile-menu"
        className="md:hidden border-t bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60"
        initial={false}
        animate={menuOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
        style={{ overflow: "hidden" }}
      >
        <div className="container mx-auto px-4 py-2 flex flex-col">
          <NavLink href="/" active={pathname === "/"}>
            Home
          </NavLink>
          <NavLink href="/detector" active={pathname?.startsWith("/detector")}>
            Detector
          </NavLink>
          <NavLink href="/about" active={pathname?.startsWith("/about")}>
            About
          </NavLink>
          <NavLink href="/pricing" active={pathname?.startsWith("/pricing")}>
            Pricing
          </NavLink>
          <NavLink href="/contact" active={pathname?.startsWith("/contact")}>
            Contact
          </NavLink>
          <div className="mt-1">
            <Button asChild className="bg-primary text-primary-foreground w-full">
              <Link href="/detector">Try Now</Link>
            </Button>
          </div>
        </div>
      </motion.div>
    </header>
  )
}

function NavLink({
  href,
  active,
  children,
}: {
  href: string
  active?: boolean
  children: React.ReactNode
}) {
  return (
    <Link href={href} className={cn("px-3 py-2 text-sm rounded-md hover:bg-secondary", active && "bg-secondary")}>
      {children}
    </Link>
  )
}
