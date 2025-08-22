"use client"

import { useState } from "react"
import { PageTransition } from "@/components/page-transition"
import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ShoppingCart, Heart, ArrowLeft } from "lucide-react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { marketplaceProducts } from "@/lib/data"

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = marketplaceProducts.find((p) => p.id === params.id) || marketplaceProducts[0]
  const [quantity, setQuantity] = useState(1)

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
          <div className="container py-12">
            <Link href="/marketplace" className="inline-flex items-center text-primary hover:underline mb-6">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Marketplace
            </Link>
            <div className="grid md:grid-cols-2 gap-12">
              <motion.div {...fadeInUp}>
                <div className="relative aspect-square overflow-hidden rounded-lg">
                  <Image src={product.image || "/placeholder.svg"} alt={product.name} fill className="object-cover" />
                </div>
              </motion.div>
              <motion.div {...fadeInUp} transition={{ delay: 0.2 }}>
                <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
                <div className="flex items-center gap-2 mb-4">
                  <Badge variant="outline">{product.category}</Badge>
                  <span className="text-muted-foreground">By {product.ngo}</span>
                </div>
                <p className="text-3xl font-bold mb-6">₹{product.price.toFixed(2)}</p>
                <p className="text-muted-foreground mb-6">{product.description}</p>
                <div className="flex items-center gap-4 mb-6">
                  <Button variant="outline" onClick={() => setQuantity((q) => Math.max(1, q - 1))}>
                    -
                  </Button>
                  <span className="text-xl font-semibold">{quantity}</span>
                  <Button variant="outline" onClick={() => setQuantity((q) => q + 1)}>
                    +
                  </Button>
                </div>
                <div className="flex gap-4 mb-8">
                  <Button className="flex-1">
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Add to Cart
                  </Button>
                  <Button variant="outline">
                    <Heart className="h-4 w-4" />
                  </Button>
                </div>
                <Tabs defaultValue="details">
                  <TabsList>
                    <TabsTrigger value="details">Product Details</TabsTrigger>
                    <TabsTrigger value="impact">Impact</TabsTrigger>
                  </TabsList>
                  <TabsContent value="details">
                    <Card>
                      <CardContent className="pt-6">
                        <p>{product.details}</p>
                      </CardContent>
                    </Card>
                  </TabsContent>
                  <TabsContent value="impact">
                    <Card>
                      <CardContent className="pt-6">
                        <p>{product.impact}</p>
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>
              </motion.div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </PageTransition>
  )
}

