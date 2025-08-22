import { PageTransition } from "@/components/page-transition"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"
import {
  Globe,
  MapPin,
  Calendar,
  Users,
  Phone,
  Mail,
  ExternalLink,
  Facebook,
  Twitter,
  Instagram,
  CheckCircle2,
} from "lucide-react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { allNgos } from "@/lib/data"
import DonateForm from "@/components/donate-form"

export default function NGOPage({ params }: { params: { id: string } }) {
  // In a real app, you would fetch this data from an API
  const ngo = allNgos.find((n) => n.id === params.id) || allNgos[0]

  return (
    <PageTransition>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          {/* Hero Section */}
          <section className="relative">
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/30 z-10" />
            <div className="relative h-[400px]">
              <Image src={ngo.coverImage || ngo.image} alt={ngo.name} fill className="object-cover" priority />
            </div>
            <div className="container absolute inset-0 z-20 flex flex-col justify-end pb-12 text-white">
              <div className="max-w-3xl space-y-4">
                <Badge className="bg-primary hover:bg-primary/90">{ngo.category}</Badge>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">{ngo.name}</h1>
                <p className="text-lg text-white/90 line-clamp-2">{ngo.description}</p>
                <div className="flex flex-wrap gap-4 pt-2">
                  <div className="flex items-center gap-1 text-sm">
                    <MapPin className="h-4 w-4" />
                    <span>{ngo.location}</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm">
                    <Calendar className="h-4 w-4" />
                    <span>Founded {ngo.founded}</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm">
                    <Users className="h-4 w-4" />
                    <span>{ngo.employees} employees</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Main Content */}
          <section className="py-12">
            <div className="container">
              <div className="grid lg:grid-cols-3 gap-8">
                {/* Left Column - NGO Info */}
                <div className="lg:col-span-2">
                  <Tabs defaultValue="about" className="w-full">
                    <TabsList className="w-full justify-start mb-8">
                      <TabsTrigger value="about">About</TabsTrigger>
                      <TabsTrigger value="projects">Projects</TabsTrigger>
                      <TabsTrigger value="impact">Impact</TabsTrigger>
                      <TabsTrigger value="updates">Updates</TabsTrigger>
                    </TabsList>
                    <TabsContent value="about" className="space-y-8">
                      <div>
                        <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
                        <p className="text-muted-foreground">{ngo.mission}</p>
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold mb-4">About Us</h2>
                        <p className="text-muted-foreground mb-4">{ngo.about}</p>
                        <p className="text-muted-foreground">
                          Since our founding in {ngo.founded}, we've been committed to making a difference in
                          {ngo.location} and beyond. Our team of {ngo.employees} dedicated professionals works
                          tirelessly to address the most pressing challenges in {ngo.category.toLowerCase()}.
                        </p>
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold mb-4">Our Approach</h2>
                        <div className="grid sm:grid-cols-2 gap-4">
                          {ngo.approaches.map((approach, index) => (
                            <Card key={index}>
                              <CardContent className="p-6">
                                <div className="flex gap-4">
                                  <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0" />
                                  <div>
                                    <h3 className="font-semibold mb-2">{approach.title}</h3>
                                    <p className="text-sm text-muted-foreground">{approach.description}</p>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold mb-4">Contact Information</h2>
                        <div className="grid sm:grid-cols-2 gap-6">
                          <div className="flex items-start gap-3">
                            <Mail className="h-5 w-5 text-muted-foreground mt-0.5" />
                            <div>
                              <p className="font-medium">Email</p>
                              <a href={`mailto:₹{ngo.email}`} className="text-primary hover:underline">
                                {ngo.email}
                              </a>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <Phone className="h-5 w-5 text-muted-foreground mt-0.5" />
                            <div>
                              <p className="font-medium">Phone</p>
                              <a href={`tel:₹{ngo.phone}`} className="text-primary hover:underline">
                                {ngo.phone}
                              </a>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <Globe className="h-5 w-5 text-muted-foreground mt-0.5" />
                            <div>
                              <p className="font-medium">Website</p>
                              <a
                                href={ngo.website}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-primary hover:underline flex items-center gap-1"
                              >
                                {ngo.website.replace(/^https?:\/\//, "")}
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                            <div>
                              <p className="font-medium">Headquarters</p>
                              <p className="text-muted-foreground">{ngo.headquarters}</p>
                            </div>
                          </div>
                        </div>
                        <div className="mt-6 flex gap-4">
                          <a
                            href={ngo.socialMedia.facebook}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-muted-foreground hover:text-primary"
                          >
                            <Facebook className="h-5 w-5" />
                          </a>
                          <a
                            href={ngo.socialMedia.twitter}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-muted-foreground hover:text-primary"
                          >
                            <Twitter className="h-5 w-5" />
                          </a>
                          <a
                            href={ngo.socialMedia.instagram}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-muted-foreground hover:text-primary"
                          >
                            <Instagram className="h-5 w-5" />
                          </a>
                        </div>
                      </div>
                    </TabsContent>
                    <TabsContent value="projects" className="space-y-8">
                      <h2 className="text-2xl font-bold mb-4">Current Projects</h2>
                      <div className="grid gap-6">
                        {ngo.projects.map((project, index) => (
                          <Card key={index}>
                            <div className="grid md:grid-cols-[250px_1fr] overflow-hidden">
                              <div className="relative h-48 md:h-full">
                                <Image
                                  src={project.image || "/placeholder.svg"}
                                  alt={project.title}
                                  fill
                                  className="object-cover"
                                />
                              </div>
                              <CardContent className="p-6">
                                <div className="flex justify-between items-start mb-2">
                                  <h3 className="text-xl font-semibold">{project.title}</h3>
                                  <Badge variant="outline">{project.status}</Badge>
                                </div>
                                <p className="text-muted-foreground mb-4">{project.description}</p>
                                <div className="space-y-2">
                                  <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Project Goal</span>
                                    <span className="font-medium">₹{project.goal.toLocaleString()}</span>
                                  </div>
                                  <div className="w-full bg-muted rounded-full h-2.5">
                                    <div
                                      className="bg-primary h-2.5 rounded-full"
                                      style={{ width: `₹{(project.raised / project.goal) * 100}%` }}
                                    ></div>
                                  </div>
                                  <div className="flex justify-between text-sm">
                                    <span className="font-medium text-primary">
                                      ₹{project.raised.toLocaleString()} raised
                                    </span>
                                    <span className="text-muted-foreground">
                                      {Math.round((project.raised / project.goal) * 100)}%
                                    </span>
                                  </div>
                                </div>
                                <div className="mt-4">
                                  <Button size="sm">Support This Project</Button>
                                </div>
                              </CardContent>
                            </div>
                          </Card>
                        ))}
                      </div>
                    </TabsContent>
                    <TabsContent value="impact" className="space-y-8">
                      <h2 className="text-2xl font-bold mb-4">Our Impact</h2>
                      <div className="grid sm:grid-cols-3 gap-6 mb-8">
                        {ngo.impact.stats.map((stat, index) => (
                          <Card key={index}>
                            <CardContent className="p-6 text-center">
                              <p className="text-3xl font-bold text-primary mb-2">{stat.value}</p>
                              <p className="text-muted-foreground">{stat.label}</p>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold mb-4">Impact Stories</h3>
                        <div className="grid gap-6">
                          {ngo.impact.stories.map((story, index) => (
                            <Card key={index}>
                              <CardContent className="p-6">
                                <div className="flex flex-col md:flex-row gap-6">
                                  <div className="relative h-48 md:h-auto md:w-1/3 rounded-md overflow-hidden">
                                    <Image
                                      src={story.image || "/placeholder.svg"}
                                      alt={story.title}
                                      fill
                                      className="object-cover"
                                    />
                                  </div>
                                  <div className="md:w-2/3">
                                    <h4 className="text-lg font-semibold mb-2">{story.title}</h4>
                                    <p className="text-muted-foreground mb-4">{story.description}</p>
                                    <div className="flex items-center gap-2">
                                      <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                                        <Users className="h-5 w-5 text-muted-foreground" />
                                      </div>
                                      <div>
                                        <p className="font-medium">{story.person}</p>
                                        <p className="text-sm text-muted-foreground">{story.location}</p>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      </div>
                    </TabsContent>
                    <TabsContent value="updates" className="space-y-8">
                      <h2 className="text-2xl font-bold mb-4">Latest Updates</h2>
                      <div className="space-y-6">
                        {ngo.updates.map((update, index) => (
                          <div key={index} className="border-b pb-6 last:border-0">
                            <div className="flex items-center gap-2 mb-2">
                              <Badge variant="outline">{update.type}</Badge>
                              <span className="text-sm text-muted-foreground">{update.date}</span>
                            </div>
                            <h3 className="text-xl font-semibold mb-2">{update.title}</h3>
                            <p className="text-muted-foreground mb-4">{update.content}</p>
                            {update.image && (
                              <div className="relative h-64 rounded-md overflow-hidden">
                                <Image
                                  src={update.image || "/placeholder.svg"}
                                  alt={update.title}
                                  fill
                                  className="object-cover"
                                />
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </TabsContent>
                  </Tabs>
                </div>

                {/* Right Column - Donation Form */}
                <div className="lg:col-span-1">
                  <div className="sticky top-8 space-y-6">
                    <Card>
                      <CardContent className="p-6">
                        <h2 className="text-xl font-bold mb-4">Support Our Work</h2>
                        <div className="space-y-2 mb-6">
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
                        <DonateForm ngoId={ngo.id} ngoName={ngo.name} />
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="p-6">
                        <h3 className="font-semibold mb-2">Verified Organization</h3>
                        <p className="text-sm text-muted-foreground mb-4">
                          This NGO has been verified by NGO Connect and meets our standards for transparency and
                          accountability.
                        </p>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                            <CheckCircle2 className="h-3 w-3 mr-1" />
                            Verified
                          </Badge>
                          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                            <CheckCircle2 className="h-3 w-3 mr-1" />
                            Tax Exempt
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="p-6">
                        <h3 className="font-semibold mb-2">Share This NGO</h3>
                        <p className="text-sm text-muted-foreground mb-4">
                          Help spread the word about {ngo.name} and their important work.
                        </p>
                        <div className="flex gap-4">
                          <Button variant="outline" size="icon">
                            <Facebook className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="icon">
                            <Twitter className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="icon">
                            <Mail className="h-4 w-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Similar NGOs */}
          <section className="py-12 bg-muted/30">
            <div className="container">
              <h2 className="text-2xl font-bold mb-8">Similar Organizations</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {allNgos
                  .filter((n) => n.id !== ngo.id && n.category === ngo.category)
                  .slice(0, 3)
                  .map((similarNgo) => (
                    <Card key={similarNgo.id} className="overflow-hidden">
                      <div className="relative h-40">
                        <Image
                          src={similarNgo.image || "/placeholder.svg"}
                          alt={similarNgo.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <CardContent className="p-6">
                        <h3 className="font-semibold mb-1">{similarNgo.name}</h3>
                        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{similarNgo.description}</p>
                        <Button asChild className="w-full" variant="outline">
                          <Link href={`/ngos/₹{similarNgo.id}`}>View Details</Link>
                        </Button>
                      </CardContent>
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

