"use client"

import { useState } from "react"
import { PageTransition } from "@/components/page-transition"
import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Filter, X } from "lucide-react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { allNgos } from "@/lib/data"

const categories = ["All", "Education", "Health", "Environment", "Humanitarian", "Children", "Women's Rights"]
const locations = ["All", "Global", "Africa", "Asia", "Europe", "North America", "South America"]

export default function NGODirectoryPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedLocation, setSelectedLocation] = useState("All")
  const [sortBy, setSortBy] = useState("name")
  const [showFilters, setShowFilters] = useState(false)

  const filteredNgos = allNgos
    .filter(
      (ngo) =>
        (searchTerm === "" ||
          ngo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          ngo.description.toLowerCase().includes(searchTerm.toLowerCase())) &&
        (selectedCategory === "All" || ngo.category === selectedCategory) &&
        (selectedLocation === "All" || ngo.location.includes(selectedLocation)),
    )
    .sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name)
      if (sortBy === "raised") return b.raised - a.raised
      return 0
    })

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 },
  }

  return (
    <PageTransition>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <section className="bg-muted py-12">
            <div className="container">
              <motion.div className="max-w-3xl" {...fadeInUp}>
                <h1 className="text-4xl font-bold tracking-tight mb-4">NGO Directory</h1>
                <p className="text-xl text-muted-foreground mb-6">
                  Explore our comprehensive list of verified non-profit organizations making a difference around the
                  world.
                </p>
              </motion.div>
            </div>
          </section>

          <section className="py-8 border-b">
            <div className="container">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by name or keyword..."
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-full sm:w-[180px]">
                      <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="name">Name</SelectItem>
                      <SelectItem value="raised">Amount Raised</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button
                    variant="outline"
                    className="flex items-center gap-2"
                    onClick={() => setShowFilters(!showFilters)}
                  >
                    <Filter className="h-4 w-4" />
                    {showFilters ? "Hide Filters" : "Show Filters"}
                  </Button>
                </div>
              </div>
              {showFilters && (
                <motion.div
                  className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div>
                    <label className="text-sm font-medium mb-2 block">Category</label>
                    <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category} value={category}>
                            {category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Location</label>
                    <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select location" />
                      </SelectTrigger>
                      <SelectContent>
                        {locations.map((location) => (
                          <SelectItem key={location} value={location}>
                            {location}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </motion.div>
              )}
            </div>
          </section>

          <section className="py-12">
            <div className="container">
              <div className="mb-6 flex justify-between items-center">
                <p className="text-muted-foreground">Showing {filteredNgos.length} results</p>
                {(searchTerm || selectedCategory !== "All" || selectedLocation !== "All") && (
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSearchTerm("")
                      setSelectedCategory("All")
                      setSelectedLocation("All")
                    }}
                  >
                    <X className="h-4 w-4 mr-2" />
                    Clear Filters
                  </Button>
                )}
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredNgos.map((ngo, index) => (
                  <motion.div key={ngo.id} {...fadeInUp} transition={{ delay: index * 0.1 }}>
                    <Card className="overflow-hidden h-full flex flex-col">
                      <div className="relative h-48">
                        <Image src={ngo.image || "/placeholder.svg"} alt={ngo.name} fill className="object-cover" />
                      </div>
                      <CardHeader>
                        <div className="flex justify-between items-start">
                          <CardTitle>{ngo.name}</CardTitle>
                          <Badge variant="outline">{ngo.category}</Badge>
                        </div>
                        <CardDescription className="line-clamp-2">{ngo.description}</CardDescription>
                      </CardHeader>
                      <CardContent className="flex-grow">
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Fundraising Goal</span>
                            <span className="font-medium">₹{ngo.goal.toLocaleString('en-IN')}</span>
                          </div>
                          <div className="w-full bg-muted rounded-full h-2.5">
                            <div
                              className="bg-primary h-2.5 rounded-full"
                              style={{ width: `₹{(ngo.raised / ngo.goal) * 100}%` }}
                            ></div>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="font-medium text-primary">₹{ngo.raised.toLocaleString()} raised</span>
                            <span className="text-muted-foreground">{Math.round((ngo.raised / ngo.goal) * 100)}%</span>
                          </div>
                        </div>
                      </CardContent>
                      <CardFooter>
                        <Button asChild className="w-full">
                          <Link href={`/ngos/₹{ngo.id}`}>View Details</Link>
                        </Button>
                      </CardFooter>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </PageTransition>
  )
}

