import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { Search, ArrowRight, Leaf } from "lucide-react"

const CONCERN_CATEGORIES = [
  {
    category: "Metabolic & Lifestyle",
    concerns: [
      { label: "Diabetes / Blood Sugar", icon: "🩸", popular: true },
      { label: "Obesity / Weight Loss", icon: "⚖️", popular: true },
      { label: "Thyroid Disorders", icon: "🦋", popular: false },
      { label: "PCOS / Hormonal Imbalance", icon: "🌸", popular: true },
    ],
  },
  {
    category: "Digestive Health",
    concerns: [
      { label: "Acidity / GERD", icon: "🔥", popular: true },
      { label: "Constipation / IBS", icon: "🫁", popular: false },
      { label: "Bloating", icon: "💨", popular: false },
      { label: "Liver Health", icon: "🧡", popular: false },
    ],
  },
  {
    category: "Mind & Nervous System",
    concerns: [
      { label: "Stress & Anxiety", icon: "🧘", popular: true },
      { label: "Sleep Disorders", icon: "🌙", popular: true },
      { label: "Brain Fog / Memory", icon: "🧠", popular: false },
      { label: "Depression Support", icon: "💙", popular: false },
    ],
  },
  {
    category: "Skin & Hair",
    concerns: [
      { label: "Hair Fall", icon: "🌿", popular: true },
      { label: "Acne / Pimples", icon: "✨", popular: true },
      { label: "Eczema / Psoriasis", icon: "🌱", popular: false },
      { label: "Premature Greying", icon: "⚪", popular: false },
    ],
  },
  {
    category: "Joints & Bones",
    concerns: [
      { label: "Arthritis / Joint Pain", icon: "🦴", popular: true },
      { label: "Back Pain", icon: "⬅️", popular: true },
      { label: "Osteoporosis", icon: "💊", popular: false },
      { label: "Sports Injuries", icon: "⚡", popular: false },
    ],
  },
  {
    category: "Women's Health",
    concerns: [
      { label: "Menstrual Issues", icon: "🌺", popular: true },
      { label: "Menopause Support", icon: "🍂", popular: false },
      { label: "Pregnancy Care", icon: "🤱", popular: false },
      { label: "Postpartum Wellness", icon: "💕", popular: false },
    ],
  },
]

export default function ConsultByConcern() {
  const navigate = useNavigate()
  const [search, setSearch] = useState("")
  const [selected, setSelected] = useState<string | null>(null)

  const filtered = search
    ? CONCERN_CATEGORIES.map((cat) => ({
        ...cat,
        concerns: cat.concerns.filter((c) => c.label.toLowerCase().includes(search.toLowerCase())),
      })).filter((cat) => cat.concerns.length > 0)
    : CONCERN_CATEGORIES

  const handleSelect = (concern: string) => {
    setSelected(concern)
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar variant="landing" />

      <main className="flex-1 mx-auto max-w-4xl w-full px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="text-center space-y-3 mb-8">
          <Badge className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/10 gap-1.5">
            <Leaf className="w-3 h-3" /> Consult by Concern
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight">What are you dealing with?</h1>
          <p className="text-muted-foreground max-w-lg mx-auto text-sm">
            Choose your concern and we'll connect you with the right Ayurvedic specialist who has experience treating this condition.
          </p>
        </div>

        {/* Search */}
        <div className="relative mb-8 max-w-md mx-auto">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search your concern..."
            className="pl-9 h-11"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Concern Grid */}
        <div className="space-y-8">
          {filtered.map((cat) => (
            <div key={cat.category}>
              <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">{cat.category}</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {cat.concerns.map((concern) => (
                  <button
                    key={concern.label}
                    onClick={() => handleSelect(concern.label)}
                    className={`relative rounded-xl border p-3.5 text-left transition-all hover:shadow-sm group ${
                      selected === concern.label
                        ? "border-primary bg-primary/5 shadow-sm"
                        : "border-border bg-card hover:border-primary/40"
                    }`}
                  >
                    {concern.popular && (
                      <div className="absolute -top-1.5 right-2">
                        <Badge className="bg-saffron text-saffron-foreground border-0 text-[9px] px-1.5 py-0">Popular</Badge>
                      </div>
                    )}
                    <div className="text-2xl mb-2">{concern.icon}</div>
                    <div className="text-xs font-medium leading-snug">{concern.label}</div>
                    {selected === concern.label && (
                      <div className="absolute top-2 right-2 w-4 h-4 rounded-full bg-primary flex items-center justify-center">
                        <span className="text-primary-foreground text-[8px]">✓</span>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Action */}
        {selected && (
          <div className="fixed bottom-0 left-0 right-0 p-4 bg-background/95 backdrop-blur border-t z-40">
            <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
              <div>
                <div className="text-xs text-muted-foreground">Selected concern</div>
                <div className="font-semibold text-sm">{selected}</div>
              </div>
              <Button onClick={() => navigate(`/find-doctor?concern=${encodeURIComponent(selected)}`)} className="gap-2 shrink-0">
                Find Doctors <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}
      </main>

      <div className={selected ? "pb-24" : ""} />
      <Footer />
    </div>
  )
}
