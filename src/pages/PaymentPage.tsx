import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import Navbar from "@/components/Navbar"
import StepIndicator from "@/components/StepIndicator"
import { Shield, Tag, Video, Clock, Star, CircleCheck as CheckCircle, ArrowRight, CreditCard } from "lucide-react"

const STEPS = [{ label: "Type" }, { label: "Doctor" }, { label: "Slot" }, { label: "Intake" }, { label: "Payment" }]

export default function PaymentPage() {
  const navigate = useNavigate()
  const [coupon, setCoupon] = useState("")
  const [couponApplied, setCouponApplied] = useState(false)
  const [couponError, setCouponError] = useState(false)
  const [payMethod, setPayMethod] = useState<"upi" | "card" | "netbanking">("upi")

  const baseAmount = 499
  const discount = couponApplied ? 100 : 50
  const total = baseAmount - discount

  const applyCoupon = () => {
    if (coupon.toUpperCase() === "HEAL100") {
      setCouponApplied(true)
      setCouponError(false)
    } else {
      setCouponError(true)
      setCouponApplied(false)
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar variant="landing" />

      <main className="flex-1 mx-auto max-w-3xl w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <StepIndicator steps={STEPS} currentStep={4} />
        </div>

        <div className="grid md:grid-cols-5 gap-6">
          {/* Payment Form */}
          <div className="md:col-span-3 space-y-5">
            <div>
              <h1 className="text-xl font-bold">Secure Payment</h1>
              <p className="text-sm text-muted-foreground mt-1">Your consultation is almost confirmed.</p>
            </div>

            {/* Payment Methods */}
            <Card>
              <CardContent className="p-5 space-y-4">
                <h3 className="font-semibold text-sm">Select Payment Method</h3>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: "upi", label: "UPI", icon: "📱" },
                    { id: "card", label: "Card", icon: "💳" },
                    { id: "netbanking", label: "Net Banking", icon: "🏦" },
                  ].map((m) => (
                    <button
                      key={m.id}
                      onClick={() => setPayMethod(m.id as typeof payMethod)}
                      className={`flex flex-col items-center gap-1.5 p-3 rounded-lg border transition-all ${
                        payMethod === m.id ? "border-primary bg-primary/5 shadow-sm" : "border-border hover:border-primary/30"
                      }`}
                    >
                      <span className="text-xl">{m.icon}</span>
                      <span className="text-xs font-medium">{m.label}</span>
                    </button>
                  ))}
                </div>

                {payMethod === "upi" && (
                  <div className="space-y-3">
                    <div className="grid grid-cols-3 gap-2">
                      {["GPay", "PhonePe", "Paytm"].map((app) => (
                        <button key={app} className="p-2.5 rounded-lg border text-xs font-medium hover:border-primary hover:bg-primary/5 transition-all">
                          {app}
                        </button>
                      ))}
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-px bg-border" />
                      <span className="text-xs text-muted-foreground">or enter UPI ID</span>
                      <div className="flex-1 h-px bg-border" />
                    </div>
                    <Input placeholder="yourname@upi" className="h-10" />
                  </div>
                )}

                {payMethod === "card" && (
                  <div className="space-y-3">
                    <div className="space-y-1.5">
                      <Label className="text-xs">Card Number</Label>
                      <Input placeholder="1234 5678 9012 3456" className="h-10" />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <Label className="text-xs">Expiry</Label>
                        <Input placeholder="MM/YY" className="h-10" />
                      </div>
                      <div className="space-y-1.5">
                        <Label className="text-xs">CVV</Label>
                        <Input placeholder="• • •" type="password" className="h-10" />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs">Name on Card</Label>
                      <Input placeholder="As on card" className="h-10" />
                    </div>
                  </div>
                )}

                {payMethod === "netbanking" && (
                  <div className="grid grid-cols-3 gap-2">
                    {["SBI", "HDFC", "ICICI", "Axis", "Kotak", "Other"].map((bank) => (
                      <button key={bank} className="p-2.5 rounded-lg border text-xs font-medium hover:border-primary hover:bg-primary/5 transition-all">
                        {bank}
                      </button>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Coupon */}
            <Card>
              <CardContent className="p-5 space-y-3">
                <h3 className="font-semibold text-sm flex items-center gap-2">
                  <Tag className="w-4 h-4 text-primary" /> Apply Coupon
                </h3>
                <div className="flex gap-2">
                  <Input
                    placeholder="Enter coupon code"
                    className="h-10"
                    value={coupon}
                    onChange={(e) => { setCoupon(e.target.value.toUpperCase()); setCouponError(false) }}
                  />
                  <Button variant="outline" onClick={applyCoupon} disabled={!coupon} className="shrink-0">
                    Apply
                  </Button>
                </div>
                {couponApplied && (
                  <div className="flex items-center gap-2 text-xs text-primary bg-primary/5 px-3 py-2 rounded-lg">
                    <CheckCircle className="w-3.5 h-3.5" /> HEAL100 applied — ₹100 off!
                  </div>
                )}
                {couponError && (
                  <div className="text-xs text-destructive">Invalid coupon code. Try HEAL100.</div>
                )}
                <p className="text-xs text-muted-foreground">Try <span className="font-mono text-foreground cursor-pointer" onClick={() => setCoupon("HEAL100")}>HEAL100</span> for ₹100 off</p>
              </CardContent>
            </Card>

            {/* Trust */}
            <div className="flex items-center gap-2 text-xs text-muted-foreground p-3 bg-muted/40 rounded-lg">
              <Shield className="w-4 h-4 text-primary shrink-0" />
              Payments are encrypted and processed securely. We do not store card details.
            </div>
          </div>

          {/* Order Summary */}
          <div className="md:col-span-2">
            <Card className="sticky top-20">
              <CardContent className="p-5 space-y-4">
                <h3 className="font-semibold">Order Summary</h3>

                <div className="bg-muted/40 rounded-xl p-3 space-y-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Video className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <div className="text-xs font-medium">Video Consultation</div>
                      <div className="text-[10px] text-muted-foreground">Dr. Priya Sharma</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                    <Star className="w-3 h-3 fill-saffron text-saffron" /> 4.9 •
                    <Clock className="w-3 h-3" /> Today, 4:30 PM • 25 mins
                  </div>
                </div>

                <Separator />

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Consultation fee</span>
                    <span>₹{baseAmount}</span>
                  </div>
                  <div className="flex justify-between text-primary">
                    <span>Platform discount</span>
                    <span>-₹50</span>
                  </div>
                  {couponApplied && (
                    <div className="flex justify-between text-primary">
                      <span>Coupon (HEAL100)</span>
                      <span>-₹100</span>
                    </div>
                  )}
                </div>

                <Separator />

                <div className="flex justify-between font-bold text-base">
                  <span>Total</span>
                  <span className="text-primary">₹{total}</span>
                </div>

                <Button className="w-full gap-2" onClick={() => navigate("/payment-success")}>
                  <CreditCard className="w-4 h-4" /> Pay ₹{total} <ArrowRight className="w-4 h-4" />
                </Button>

                <p className="text-[10px] text-muted-foreground text-center">
                  Free cancellation up to 2 hours before consultation
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
