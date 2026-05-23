import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Navbar from "@/components/Navbar"
import StepIndicator from "@/components/StepIndicator"
import { Video, Phone, MessageCircle, MapPin, ArrowRight, CircleCheck as CheckCircle, Clock, Shield } from "lucide-react"

const TYPES = [
  {
    id: "video",
    icon: Video,
    title: "Video Consultation",
    tagline: "See your doctor face-to-face",
    desc: "Connect via video call from the comfort of your home. The doctor can see you, observe your appearance, and give a thorough assessment.",
    price: "₹499",
    duration: "25–30 mins",
    features: ["Face-to-face interaction", "Doctor can observe symptoms", "Full discussion", "Digital prescription"],
    badge: "Most Preferred",
    color: "text-primary",
    bg: "bg-primary/5 border-primary/30",
  },
  {
    id: "voice",
    icon: Phone,
    title: "Voice Consultation",
    tagline: "Comfortable, private voice call",
    desc: "A private voice-only consultation. Comfortable if you prefer not to be on camera. Full diagnosis and prescription included.",
    price: "₹299",
    duration: "20–25 mins",
    features: ["Private voice-only", "Comfortable & relaxed", "Full prescription", "Saves bandwidth"],
    badge: "",
    color: "text-foreground",
    bg: "",
  },
  {
    id: "direct",
    icon: MessageCircle,
    title: "Doctor Calls You",
    tagline: "Doctor contacts you at your slot",
    desc: "Simply book a slot and wait. Your doctor will call you directly at the scheduled time. No app needed — just your phone.",
    price: "₹199",
    duration: "15–20 mins",
    features: ["No app or login needed", "Doctor calls your number", "Quick consultation", "Basic prescription"],
    badge: "Easiest",
    color: "text-foreground",
    bg: "",
  },
  {
    id: "clinic",
    icon: MapPin,
    title: "Clinic Visit",
    tagline: "In-person at wellness center",
    desc: "Visit our certified wellness center for a comprehensive in-person Ayurvedic assessment including Nadi Pariksha (pulse diagnosis).",
    price: "₹599",
    duration: "45–60 mins",
    features: ["Physical examination", "Nadi Pariksha included", "Panchakarma eligibility", "Comprehensive plan"],
    badge: "Recommended",
    color: "text-foreground",
    bg: "",
  },
]

const STEPS = [{ label: "Type" }, { label: "Doctor" }, { label: "Slot" }, { label: "Intake" }, { label: "Payment" }]

export default function ConsultationTypePage() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState<string | null>(null)

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar variant="landing" />

      <main className="flex-1 mx-auto max-w-3xl w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <StepIndicator steps={STEPS} currentStep={0} />
        </div>

        <div className="text-center space-y-2 mb-8">
          <h1 className="text-2xl font-bold">How would you like to consult?</h1>
          <p className="text-muted-foreground text-sm">Choose the format that works best for you. All consultations include a digital prescription.</p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {TYPES.map((type) => (
            <button
              key={type.id}
              onClick={() => setSelected(type.id)}
              className={`relative rounded-2xl border-2 p-5 text-left transition-all hover:shadow-md ${
                selected === type.id
                  ? "border-primary bg-primary/5 shadow-md"
                  : "border-border bg-card hover:border-primary/40"
              }`}
            >
              {type.badge && (
                <div className="absolute -top-2 right-4">
                  <Badge className="bg-saffron text-saffron-foreground border-0 text-[10px]">{type.badge}</Badge>
                </div>
              )}
              {selected === type.id && (
                <div className="absolute top-3 right-3">
                  <CheckCircle className="w-5 h-5 text-primary" />
                </div>
              )}
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${selected === type.id ? "bg-primary text-primary-foreground" : "bg-muted"}`}>
                  <type.icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-semibold text-sm">{type.title}</div>
                  <div className="text-xs text-muted-foreground">{type.tagline}</div>
                </div>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed mb-3">{type.desc}</p>
              <div className="space-y-1 mb-3">
                {type.features.map((f) => (
                  <div key={f} className="flex items-center gap-1.5 text-xs">
                    <div className="w-3.5 h-3.5 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <span className="text-primary text-[8px]">✓</span>
                    </div>
                    {f}
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between border-t pt-3 mt-3">
                <span className="text-lg font-bold text-primary">{type.price}</span>
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {type.duration}
                </span>
              </div>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 bg-muted/40 rounded-xl p-3 mb-6 text-xs text-muted-foreground">
          <Shield className="w-4 h-4 text-primary shrink-0" />
          All consultations are conducted by certified Ayurvedic practitioners. Prescriptions are legally valid and digitally signed.
        </div>

        <Button
          className="w-full h-12 gap-2 text-base"
          disabled={!selected}
          onClick={() => navigate("/book-slot")}
        >
          Continue to Booking <ArrowRight className="w-5 h-5" />
        </Button>
      </main>
    </div>
  )
}
