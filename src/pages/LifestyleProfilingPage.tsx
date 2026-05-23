import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Slider } from "@/components/ui/slider"
import Navbar from "@/components/Navbar"
import { ArrowRight, ArrowLeft, Leaf, CircleCheck as CheckCircle } from "lucide-react"

const QUESTIONS = [
  {
    id: "sleep",
    question: "How many hours do you sleep each night?",
    subtitle: "Quality sleep is fundamental to Ayurvedic wellness.",
    type: "cards",
    options: [
      { label: "Less than 5 hrs", icon: "😴", value: "low", risk: "high" },
      { label: "5–6 hrs", icon: "😐", value: "below-avg", risk: "medium" },
      { label: "7–8 hrs", icon: "🌙", value: "good", risk: "low" },
      { label: "More than 8 hrs", icon: "💤", value: "over", risk: "medium" },
    ],
  },
  {
    id: "stress",
    question: "How would you rate your stress levels?",
    subtitle: "Stress profoundly impacts your Dosha balance.",
    type: "slider",
    sliderLabel: ["Minimal", "Moderate", "Very High"],
  },
  {
    id: "diet",
    question: "How would you describe your eating habits?",
    subtitle: "Ayurveda places great importance on what, when, and how you eat.",
    type: "cards",
    options: [
      { label: "Mostly home cooked", icon: "🥗", value: "healthy", risk: "low" },
      { label: "Mix of home & outside", icon: "🍱", value: "mixed", risk: "medium" },
      { label: "Mostly outside food", icon: "🍔", value: "junk", risk: "high" },
      { label: "I skip meals often", icon: "⏰", value: "irregular", risk: "high" },
    ],
  },
  {
    id: "exercise",
    question: "How active are you physically?",
    subtitle: "Regular movement keeps your Prana (life force) flowing.",
    type: "cards",
    options: [
      { label: "Daily workout", icon: "🏃", value: "active", risk: "low" },
      { label: "2–3 times/week", icon: "🚶", value: "moderate", risk: "low" },
      { label: "Occasionally", icon: "🪑", value: "low", risk: "medium" },
      { label: "Mostly sedentary", icon: "💻", value: "sedentary", risk: "high" },
    ],
  },
  {
    id: "digestion",
    question: "How is your digestion?",
    subtitle: "Agni (digestive fire) is central to Ayurvedic health.",
    type: "multi",
    options: [
      { label: "Regular & smooth", icon: "✅", value: "good" },
      { label: "Occasional bloating", icon: "💨", value: "bloating" },
      { label: "Frequent acidity", icon: "🔥", value: "acidity" },
      { label: "Constipation", icon: "🚨", value: "constipation" },
      { label: "Irregular movements", icon: "⚠️", value: "irregular" },
    ],
  },
  {
    id: "hydration",
    question: "How much water do you drink daily?",
    subtitle: "Proper hydration supports all body functions.",
    type: "cards",
    options: [
      { label: "Less than 1L", icon: "💧", value: "low", risk: "high" },
      { label: "1–2 litres", icon: "🫗", value: "avg", risk: "medium" },
      { label: "2–3 litres", icon: "🥤", value: "good", risk: "low" },
      { label: "More than 3L", icon: "🌊", value: "high", risk: "low" },
    ],
  },
]

export default function LifestyleProfilingPage() {
  const navigate = useNavigate()
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string | string[] | number>>({})
  const [stressLevel, setStressLevel] = useState([5])
  const [multiSelected, setMultiSelected] = useState<string[]>([])

  const q = QUESTIONS[current]
  const progress = ((current) / QUESTIONS.length) * 100
  const isLast = current === QUESTIONS.length - 1

  const handleCardSelect = (value: string) => {
    setAnswers({ ...answers, [q.id]: value })
  }

  const handleMultiToggle = (value: string) => {
    const next = multiSelected.includes(value)
      ? multiSelected.filter((v) => v !== value)
      : [...multiSelected, value]
    setMultiSelected(next)
    setAnswers({ ...answers, [q.id]: next })
  }

  const handleNext = () => {
    if (q.type === "slider") {
      setAnswers({ ...answers, [q.id]: stressLevel[0] })
    }
    if (isLast) {
      navigate("/dashboard")
    } else {
      setCurrent(current + 1)
    }
  }

  const canProceed =
    q.type === "slider" ||
    (q.type === "multi" ? multiSelected.length > 0 : Boolean(answers[q.id]))

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar variant="landing" />

      <main className="flex-1 mx-auto max-w-lg w-full px-4 sm:px-6 py-8">
        {/* Progress */}
        <div className="space-y-2 mb-8">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Leaf className="w-3.5 h-3.5 text-primary" /> Wellness Profile
            </span>
            <span>{current + 1} of {QUESTIONS.length}</span>
          </div>
          <Progress value={progress + (100 / QUESTIONS.length)} className="h-1.5" />
        </div>

        {/* Question Card */}
        <div className="space-y-6">
          <div className="space-y-2">
            <Badge variant="outline" className="text-xs">{q.id.replace("_", " ").toUpperCase()}</Badge>
            <h2 className="text-xl font-bold leading-snug">{q.question}</h2>
            <p className="text-sm text-muted-foreground">{q.subtitle}</p>
          </div>

          {/* Cards */}
          {(q.type === "cards") && q.options && (
            <div className="grid grid-cols-2 gap-3">
              {q.options.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => handleCardSelect(opt.value)}
                  className={`relative p-4 rounded-2xl border-2 text-left transition-all hover:shadow-sm ${
                    answers[q.id] === opt.value
                      ? "border-primary bg-primary/5 shadow-sm"
                      : "border-border bg-card hover:border-primary/30"
                  }`}
                >
                  {answers[q.id] === opt.value && (
                    <CheckCircle className="absolute top-2.5 right-2.5 w-4 h-4 text-primary" />
                  )}
                  <span className="text-3xl block mb-2">{opt.icon}</span>
                  <span className="text-sm font-medium">{opt.label}</span>
                </button>
              ))}
            </div>
          )}

          {/* Slider */}
          {q.type === "slider" && (
            <div className="space-y-6 py-4">
              <div className="text-center">
                <span className="text-5xl font-bold text-primary">{stressLevel[0]}</span>
                <span className="text-xl text-muted-foreground">/10</span>
              </div>
              <Slider
                min={1}
                max={10}
                step={1}
                value={stressLevel}
                onValueChange={setStressLevel}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>😌 Minimal</span>
                <span>😤 Moderate</span>
                <span>😰 Very High</span>
              </div>
              <div className={`text-center text-sm font-medium px-4 py-2 rounded-lg ${
                stressLevel[0] <= 3 ? "bg-primary/10 text-primary" :
                stressLevel[0] <= 6 ? "bg-saffron/20 text-saffron-foreground" :
                "bg-destructive/10 text-destructive"
              }`}>
                {stressLevel[0] <= 3 ? "Great! Low stress levels are ideal for wellness." :
                 stressLevel[0] <= 6 ? "Moderate stress. Ayurvedic techniques can help." :
                 "High stress. This needs attention in your treatment plan."}
              </div>
            </div>
          )}

          {/* Multi Select */}
          {q.type === "multi" && q.options && (
            <div className="space-y-2">
              <p className="text-xs text-muted-foreground">Select all that apply</p>
              {q.options.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => handleMultiToggle(opt.value)}
                  className={`w-full flex items-center gap-3 p-3.5 rounded-xl border transition-all text-left ${
                    multiSelected.includes(opt.value)
                      ? "border-primary bg-primary/5"
                      : "border-border bg-card hover:border-primary/30"
                  }`}
                >
                  <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 transition-all ${
                    multiSelected.includes(opt.value) ? "border-primary bg-primary" : "border-border"
                  }`}>
                    {multiSelected.includes(opt.value) && <span className="text-primary-foreground text-[10px]">✓</span>}
                  </div>
                  <span className="text-xl">{opt.icon}</span>
                  <span className="text-sm font-medium">{opt.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex items-center gap-3 mt-8">
          {current > 0 && (
            <Button variant="outline" onClick={() => setCurrent(current - 1)} className="gap-2">
              <ArrowLeft className="w-4 h-4" /> Back
            </Button>
          )}
          <Button
            className="flex-1 gap-2"
            disabled={!canProceed}
            onClick={handleNext}
          >
            {isLast ? (
              <><CheckCircle className="w-4 h-4" /> Complete Profile</>
            ) : (
              <>Next <ArrowRight className="w-4 h-4" /></>
            )}
          </Button>
        </div>

        {/* Skip */}
        <div className="text-center mt-3">
          <button onClick={() => navigate("/dashboard")} className="text-xs text-muted-foreground hover:text-foreground transition-colors underline-offset-4 hover:underline">
            Skip for now — I'll complete later
          </button>
        </div>
      </main>
    </div>
  )
}
