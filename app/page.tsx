import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Heart, Globe, Users, TrendingUp } from "lucide-react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { featuredNgos } from "@/lib/data"
import { PageTransition } from "@/components/page-transition"
import HeroImage from "../public/hero-image.jpeg"

export default function Home() {
  return (
    <PageTransition>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          {/* Hero Section */}
          <section className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/70 z-10" />
            <div className="relative h-[600px]">
              <Image
                src = {HeroImage}
                alt="People helping in community"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="container absolute inset-0 z-20 flex flex-col justify-center items-start text-white">
              <div className="max-w-2xl space-y-6">
                <Badge className="bg-white/20 hover:bg-white/30 text-white">Making A Difference</Badge>
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
                  Connect with NGOs that are changing the world
                </h1>
                <p className="text-lg md:text-xl text-white/90">
                  NGO Connect brings together donors and organizations committed to creating positive change. Find,
                  learn about, and support causes you care about.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <Button size="lg" asChild className="bg-white text-primary hover:bg-white/90">
                    <Link href="/ngos">Explore NGOs</Link>
                  </Button>
                  <Button size="lg" variant="outline" className="border-white bg-transparent text-white hover:bg-white/80">
                    <Link href="#how-it-works">How It Works</Link>
                  </Button>
                </div>
              </div>
            </div>
          </section>

          {/* Stats Section */}
          <section className="py-12 bg-muted/50">
            <div className="container">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                <div className="text-center">
                  <p className="text-3xl md:text-4xl font-bold text-primary">500+</p>
                  <p className="text-muted-foreground">Registered NGOs</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl md:text-4xl font-bold text-primary">₹10M+</p>
                  <p className="text-muted-foreground">Donations Facilitated</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl md:text-4xl font-bold text-primary">50K+</p>
                  <p className="text-muted-foreground">Active Donors</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl md:text-4xl font-bold text-primary">100+</p>
                  <p className="text-muted-foreground">Countries Reached</p>
                </div>
              </div>
            </div>
          </section>

          {/* How It Works Section */}
          <section id="how-it-works" className="py-20">
            <div className="container">
              <div className="text-center max-w-3xl mx-auto mb-16">
                <Badge className="mb-4">Simple Process</Badge>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">How NGO Connect Works</h2>
                <p className="text-muted-foreground text-lg">
                  We've made it easy to discover and support NGOs doing important work around the world.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                <div className="flex flex-col items-center text-center p-6">
                  <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Globe className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Discover NGOs</h3>
                  <p className="text-muted-foreground">
                    Browse through our curated list of verified non-profit organizations working across various causes.
                  </p>
                </div>
                <div className="flex flex-col items-center text-center p-6">
                  <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Users className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Connect Directly</h3>
                  <p className="text-muted-foreground">
                    Learn about their missions, projects, and impact through detailed profiles and updates.
                  </p>
                </div>
                <div className="flex flex-col items-center text-center p-6">
                  <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Heart className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Make an Impact</h3>
                  <p className="text-muted-foreground">
                    Donate securely to the causes you care about and track the difference your contribution makes.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Featured NGOs Section */}
          <section className="py-20 bg-muted/30">
            <div className="container">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
                <div>
                  <Badge className="mb-4">Making An Impact</Badge>
                  <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Featured NGOs</h2>
                  <p className="text-muted-foreground text-lg mt-2 md:max-w-2xl">
                    These organizations are creating remarkable change in communities around the world.
                  </p>
                </div>
                <Button asChild className="mt-4 md:mt-0">
                  <Link href="/ngos">
                    View All NGOs
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredNgos.map((ngo) => (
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

          {/* CTA Section */}
          <section className="py-20 bg-primary text-white">
            <div className="container">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                <div className="md:max-w-2xl">
                  <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Ready to make a difference?</h2>
                  <p className="text-white/90 text-lg">
                    Join thousands of donors who are supporting impactful NGOs around the world. Start your giving
                    journey today.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" asChild className="bg-white text-primary hover:bg-white/90">
                    <Link href="/ngos">Explore NGOs</Link>
                  </Button>
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/20">
                    <Link href="/register">Create Account</Link>
                  </Button>
                </div>
              </div>
            </div>
          </section>

          {/* Testimonials Section */}
          <section className="py-20">
            <div className="container">
              <div className="text-center max-w-3xl mx-auto mb-16">
                <Badge className="mb-4">Testimonials</Badge>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">What Our Community Says</h2>
                <p className="text-muted-foreground text-lg">
                  Hear from donors and NGOs who are part of the NGO Connect community.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                <Card className="bg-muted/30">
                  <CardContent className="pt-6">
                    <div className="flex items-center mb-4">
                      <div className="mr-4 h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <Users className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold">Sarah Johnson</p>
                        <p className="text-sm text-muted-foreground">Regular Donor</p>
                      </div>
                    </div>
                    <p className="italic">
                      "NGO Connect has made it so easy to find and support causes I care about. I love being able to see
                      the direct impact of my donations."
                    </p>
                  </CardContent>
                </Card>
                <Card className="bg-muted/30">
                  <CardContent className="pt-6">
                    <div className="flex items-center mb-4">
                      <div className="mr-4 h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <Globe className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold">Clean Water Initiative</p>
                        <p className="text-sm text-muted-foreground">NGO Partner</p>
                      </div>
                    </div>
                    <p className="italic">
                      "Since joining NGO Connect, we've been able to reach more donors and increase our funding by 40%.
                      The platform has been instrumental to our growth."
                    </p>
                  </CardContent>
                </Card>
                <Card className="bg-muted/30">
                  <CardContent className="pt-6">
                    <div className="flex items-center mb-4">
                      <div className="mr-4 h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <TrendingUp className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold">Michael Chen</p>
                        <p className="text-sm text-muted-foreground">Monthly Supporter</p>
                      </div>
                    </div>
                    <p className="italic">
                      "I appreciate the transparency NGO Connect provides. I can see exactly where my money is going and
                      the progress being made on projects I support."
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </PageTransition>
  )
}

