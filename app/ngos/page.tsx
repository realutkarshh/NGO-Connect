import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Filter } from "lucide-react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { allNgos } from "@/lib/data"
import { PageTransition } from "@/components/page-transition"

export default function NGOsPage() {
  return (
    <PageTransition>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          {/* Header */}
          <section className="bg-muted py-12">
            <div className="container">
              <div className="max-w-3xl">
                <h1 className="text-4xl font-bold tracking-tight mb-4">Discover NGOs</h1>
                <p className="text-xl text-muted-foreground mb-6">
                  Browse through our directory of verified non-profit organizations making a difference around the
                  world.
                </p>
              </div>
            </div>
          </section>

          {/* Filters */}
          <section className="py-8 border-b">
            <div className="container">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search by name or keyword..." className="pl-10" />
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Select defaultValue="all">
                    <SelectTrigger className="w-full sm:w-[180px]">
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="education">Education</SelectItem>
                      <SelectItem value="health">Health</SelectItem>
                      <SelectItem value="environment">Environment</SelectItem>
                      <SelectItem value="humanitarian">Humanitarian</SelectItem>
                      <SelectItem value="children">Children</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select defaultValue="all">
                    <SelectTrigger className="w-full sm:w-[180px]">
                      <SelectValue placeholder="Location" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Locations</SelectItem>
                      <SelectItem value="africa">Africa</SelectItem>
                      <SelectItem value="asia">Asia</SelectItem>
                      <SelectItem value="europe">Europe</SelectItem>
                      <SelectItem value="north-america">North America</SelectItem>
                      <SelectItem value="south-america">South America</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline" className="flex items-center gap-2">
                    <Filter className="h-4 w-4" />
                    More Filters
                  </Button>
                </div>
              </div>
            </div>
          </section>

          {/* NGO Listing */}
          <section className="py-12">
            <div className="container">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {allNgos.map((ngo) => (
                  <Card key={ngo.id} className="overflow-hidden">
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
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Fundraising Goal</span>
                          <span className="font-medium">₹{ngo.goal.toLocaleString()}</span>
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

