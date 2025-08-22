"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CreditCard, Heart } from "lucide-react"

interface DonateFormProps {
  ngoId: string
  ngoName: string
}

export default function DonateForm({ ngoId, ngoName }: DonateFormProps) {
  const [donationAmount, setDonationAmount] = useState<string>("50")
  const [customAmount, setCustomAmount] = useState<string>("")
  const [donationType, setDonationType] = useState<"one-time" | "monthly">("one-time")

  const handleDonationSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const amount = donationAmount === "custom" ? customAmount : donationAmount

    // In a real app, this would connect to a payment processor
    alert(`Processing ${donationType} donation of ₹${amount} to ${ngoName}`)
  }

  return (
    <form onSubmit={handleDonationSubmit}>
      <Tabs defaultValue="one-time" className="mb-4">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="one-time" onClick={() => setDonationType("one-time")}>
            One-time
          </TabsTrigger>
          <TabsTrigger value="monthly" onClick={() => setDonationType("monthly")}>
            Monthly
          </TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="space-y-4">
        <div>
          <Label className="mb-2 block">Select Amount</Label>
          <RadioGroup value={donationAmount} onValueChange={setDonationAmount} className="flex flex-wrap gap-2">
            {["25", "50", "100", "250", "custom"].map((amount) => (
              <div key={amount} className="flex items-center">
                <RadioGroupItem value={amount} id={`amount-${amount}`} className="sr-only" />
                <Label
                  htmlFor={`amount-${amount}`}
                  className={`cursor-pointer rounded-md border px-4 py-2 ${
                    donationAmount === amount ? "border-primary bg-primary/10" : "border-input hover:bg-muted"
                  }`}
                >
                  {amount === "custom" ? "Custom" : `₹${amount}`}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        {donationAmount === "custom" && (
          <div>
            <Label htmlFor="custom-amount">Custom Amount</Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2">₹</span>
              <Input
                id="custom-amount"
                type="number"
                placeholder="Enter amount"
                className="pl-8"
                value={customAmount}
                onChange={(e) => setCustomAmount(e.target.value)}
                min="1"
                required
              />
            </div>
          </div>
        )}

        <div>
          <Label htmlFor="donor-name">Name (Optional)</Label>
          <Input id="donor-name" placeholder="Your name" />
        </div>

        <div>
          <Label htmlFor="donor-email">Email (Optional)</Label>
          <Input id="donor-email" type="email" placeholder="Your email" />
          <p className="text-xs text-muted-foreground mt-1">
            We'll send you a receipt and updates about your donation.
          </p>
        </div>

        <Button type="submit" className="w-full" size="lg">
          <Heart className="mr-2 h-4 w-4" />
          {donationType === "one-time" ? "Donate Now" : "Donate Monthly"}
        </Button>

        <div className="text-center text-xs text-muted-foreground">
          <p className="flex items-center justify-center">
            <CreditCard className="mr-1 h-3 w-3" />
            Secure payment processing
          </p>
        </div>
      </div>
    </form>
  )
}

