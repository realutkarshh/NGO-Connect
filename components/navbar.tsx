"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Search, Menu, ShoppingCart } from "lucide-react"

export default function Navbar() {
  const [showSearch, setShowSearch] = useState(false)

  return (
    <header className="border-b bg-background sticky top-0 z-50">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="font-bold text-xl flex items-center">
            <span className="text-primary mr-1">NGO</span>Connect
          </Link>

          <div className="hidden md:flex">
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <Link href="/directory" legacyBehavior passHref>
                    <NavigationMenuLink className={navigationMenuTriggerStyle()}>NGO Directory</NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <Link href="/marketplace" legacyBehavior passHref>
                    <NavigationMenuLink className={navigationMenuTriggerStyle()}>Marketplace</NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuTrigger>Categories</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                      {categories.map((category) => (
                        <li key={category.title}>
                          <NavigationMenuLink asChild>
                            <Link
                              href={category.href}
                              className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                            >
                              <div className="text-sm font-medium leading-none">{category.title}</div>
                              <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                {category.description}
                              </p>
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <Link href="/about" legacyBehavior passHref>
                    <NavigationMenuLink className={navigationMenuTriggerStyle()}>About Us</NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <Link href="/contact" legacyBehavior passHref>
                    <NavigationMenuLink className={navigationMenuTriggerStyle()}>Contact</NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {showSearch ? (
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search NGOs..."
                className="w-[200px] pl-10"
                autoFocus
                onBlur={() => setShowSearch(false)}
              />
            </div>
          ) : (
            <Button variant="ghost" size="icon" className="hidden md:flex" onClick={() => setShowSearch(true)}>
              <Search className="h-5 w-5" />
            </Button>
          )}

          <Button variant="ghost" size="icon" className="hidden md:flex">
            <ShoppingCart className="h-5 w-5" />
          </Button>

          <div className="hidden md:flex gap-2">
            <Button variant="outline" asChild>
              <Link href="/login">Log In</Link>
            </Button>
            <Button asChild>
              <Link href="/register">Sign Up</Link>
            </Button>
          </div>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <div className="flex flex-col gap-6 mt-6">
                <Link href="/" className="font-bold text-xl flex items-center">
                  <span className="text-primary mr-1">NGO</span>Connect
                </Link>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search NGOs..." className="pl-10" />
                </div>
                <nav className="flex flex-col gap-2">
                  <Link href="/directory" className="py-2 hover:text-primary">
                    NGO Directory
                  </Link>
                  <Link href="/marketplace" className="py-2 hover:text-primary">
                    Marketplace
                  </Link>
                  <Link href="/categories" className="py-2 hover:text-primary">
                    Categories
                  </Link>
                  <Link href="/about" className="py-2 hover:text-primary">
                    About Us
                  </Link>
                  <Link href="/contact" className="py-2 hover:text-primary">
                    Contact
                  </Link>
                </nav>
                <div className="flex flex-col gap-2 mt-4">
                  <Button variant="outline" asChild>
                    <Link href="/login">Log In</Link>
                  </Button>
                  <Button asChild>
                    <Link href="/register">Sign Up</Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}

const categories = [
  {
    title: "Education",
    description: "Organizations focused on providing quality education and learning opportunities.",
    href: "/ngos?category=education",
  },
  {
    title: "Health",
    description: "NGOs working to improve healthcare access and medical services worldwide.",
    href: "/ngos?category=health",
  },
  {
    title: "Environment",
    description: "Organizations dedicated to environmental conservation and sustainability.",
    href: "/ngos?category=environment",
  },
  {
    title: "Humanitarian",
    description: "NGOs providing emergency relief and humanitarian assistance.",
    href: "/ngos?category=humanitarian",
  },
  {
    title: "Children",
    description: "Organizations focused on child welfare, protection, and development.",
    href: "/ngos?category=children",
  },
  {
    title: "Women's Rights",
    description: "NGOs working to advance gender equality and women's empowerment.",
    href: "/ngos?category=womens-rights",
  },
]

