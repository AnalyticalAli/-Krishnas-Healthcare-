import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { Check, Star, Leaf, ArrowRight, Users } from "lucide-react"

const PLANS = [
  {
    id: "basic",
    name: "Starter Wellness",
    tagline: "Begin your Ayurvedic journey",
    price: 999,
    validity: "30 days",
    badge: "",
    color: "border-border",
    consultations: 1,
    features: [
      "1 Video Consultation (30 mins)",
      "Digital Prescription",
      "Dietary Recommendations",
      "7-day Follow-up via Chat",
      "Wellness Score Report",
    ],
    notIncluded: ["Dietician Session", "Lab Test Discount"],
  },
  {
    id: "care",
    name: "Care Plan",
    tagline: "Comprehensive 90-day wellness",
    price: 2499,
    originalPrice: 3499,
    validity: "90 days",
    badge: "Most Popular",
    color: "border-primary",
    consultations: 3,
    features: [
      "3 Video Consultations",
      "1 Free Dietician Session",
      "Digital Prescriptions",
      "15-day Follow-up via Chat",
      "Personalised Wellness Plan",
      "Medicine Reminder Setup",
      "10% Lab Test Discount",
    ],
    notIncluded: [],
  },
  {
    id: "diabetes",
    name: "Diabetes Care",
    tagline: "Specialised diabetes management",
    price: 3999,
    originalPrice: 5499,
    validity: "180 days",
    badge: "Specialised",
    color: "border-border",
    consultations: 6,
    features: [
      "6 Video Consultations",
      "2 Dietician Sessions",
      "Blood Sugar Tracking Template",
      "Monthly Progress Reports",
      "Personalised Diet Plan",
      "Herbal Protocol",
      "Priority Support",
      "15% Lab Test Discount",
    ],
    notIncluded: [],
  },
  {
    id: "family",
    name: "Family Wellness",
    tagline: "Holistic care for the whole family",
    price: 5999,
    originalPrice: 8999,
    validity: "12 months",
    badge: "Best Value",
    color: "border-border",
    consultations: 10,
    features: [
      "10 Consultations (up to 4 members)",
      "3 Dietician Sessions",
      "Unlimited Chat Support",
      "Personalised plans per member",
      "Seasonal wellness guides",
      "20% Lab Test Discount",
      "Priority Booking",
    ],
    notIncluded: [],
  },
]

export default function PlansPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar variant="landing" />

      <main className="flex-1">
        {/* Header */}
        <div className="bg-gradient-to-br from-primary/5 via-background to-saffron/5 py-12 text-center space-y-4">
          <Badge className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/10 gap-1.5">
            <Leaf className="w-3 h-3" /> Care Plans
          </Badge>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Ongoing Care, Not Just One Visit</h1>
          <p className="text-muted-foreground max-w-lg mx-auto">Our structured wellness plans include multiple consultations, dietary guidance, and personalised follow-ups for lasting transformation.</p>
        </div>

        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">
          {/* Plans Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`relative rounded-2xl border-2 bg-card flex flex-col overflow-hidden transition-all hover:shadow-lg ${plan.badge === "Most Popular" ? "border-primary shadow-md" : "border-border hover:border-primary/40"}`}
              >
                {plan.badge && (
                  <div className={`text-center text-xs font-semibold py-1.5 ${plan.badge === "Most Popular" ? "bg-primary text-primary-foreground" : "bg-saffron text-saffron-foreground"}`}>
                    {plan.badge}
                  </div>
                )}

                <div className="p-5 flex-1 space-y-4">
                  <div>
                    <h3 className="font-bold text-base">{plan.name}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">{plan.tagline}</p>
                  </div>

                  <div>
                    {plan.originalPrice && (
                      <div className="text-xs text-muted-foreground line-through">₹{plan.originalPrice}</div>
                    )}
                    <div className="flex items-end gap-1">
                      <span className="text-3xl font-bold">₹{plan.price.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="outline" className="text-[10px] px-1.5 py-0">{plan.validity}</Badge>
                      <Badge variant="outline" className="text-[10px] px-1.5 py-0">{plan.consultations} consultations</Badge>
                    </div>
                    {plan.originalPrice && (
                      <div className="text-xs text-primary font-medium mt-1">
                        Save ₹{(plan.originalPrice - plan.price).toLocaleString()} ({Math.round((1 - plan.price / plan.originalPrice) * 100)}% off)
                      </div>
                    )}
                  </div>

                  <Separator />

                  <ul className="space-y-2">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-xs">
                        <Check className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 border-t">
                  <Button
                    className={`w-full ${plan.badge === "Most Popular" ? "" : "variant-outline"}`}
                    variant={plan.badge === "Most Popular" ? "default" : "outline"}
                    onClick={() => navigate("/payment")}
                  >
                    Get Started
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* Feature comparison highlight */}
          <div className="mt-12 grid sm:grid-cols-3 gap-5">
            {[
              { icon: Star, title: "Expert Ayurvedic Doctors", desc: "All doctors are BAMS-certified with minimum 5 years of clinical experience." },
              { icon: Leaf, title: "Holistic Treatment", desc: "Plans include herbal protocols, diet charts, and lifestyle recommendations." },
              { icon: Users, title: "Ongoing Support", desc: "Regular follow-ups ensure your treatment adapts as you improve." },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="text-center space-y-2 p-5 rounded-xl bg-muted/30">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mx-auto">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-semibold text-sm">{title}</h3>
                <p className="text-xs text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>

          {/* Custom plan */}
          <div className="mt-8 text-center p-6 bg-muted/30 rounded-2xl border">
            <h3 className="font-semibold mb-2">Need a custom plan?</h3>
            <p className="text-sm text-muted-foreground mb-4">For corporate wellness, large families, or specific chronic conditions — we create tailored programmes.</p>
            <Button variant="outline" className="gap-2">
              Talk to Us <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
