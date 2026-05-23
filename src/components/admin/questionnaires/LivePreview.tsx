import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Slider } from "@/components/ui/slider"
import { Leaf, ChevronLeft, ChevronRight, Smartphone, Tablet, Monitor } from "lucide-react"
import type { LifestyleQuestionnaire, QuestionnaireQuestion } from "@/types/questionnaire"
import { cn } from "@/lib/utils"

type PreviewDevice = "mobile" | "tablet" | "desktop"

interface LivePreviewProps {
  questionnaire: LifestyleQuestionnaire
  onClose?: () => void
  embedded?: boolean
}

export default function LivePreview({ questionnaire, onClose, embedded }: LivePreviewProps) {
  const [device, setDevice] = useState<PreviewDevice>("mobile")
  const [step, setStep] = useState(0)
  const orderedQuestions = [...questionnaire.questions].sort((a, b) => a.order - b.order)
  const q = orderedQuestions[step]
  const progress = orderedQuestions.length
    ? ((step + 1) / orderedQuestions.length) * 100
    : 0

  const deviceClass = {
    mobile: "max-w-[360px]",
    tablet: "max-w-[520px]",
    desktop: "max-w-2xl",
  }[device]

  return (
    <div className={cn("flex flex-col", embedded ? "h-full" : "fixed inset-0 z-50 bg-muted/80 backdrop-blur-sm p-4 md:p-8")}>
      <div className="flex items-center justify-between mb-4 shrink-0">
        <div>
          <h3 className="font-semibold">Patient experience preview</h3>
          <p className="text-xs text-muted-foreground">Conversational wellness flow</p>
        </div>
        <div className="flex items-center gap-2">
          {(["mobile", "tablet", "desktop"] as PreviewDevice[]).map((d) => (
            <Button
              key={d}
              size="icon"
              variant={device === d ? "default" : "outline"}
              className="h-8 w-8"
              onClick={() => setDevice(d)}
            >
              {d === "mobile" && <Smartphone className="w-4 h-4" />}
              {d === "tablet" && <Tablet className="w-4 h-4" />}
              {d === "desktop" && <Monitor className="w-4 h-4" />}
            </Button>
          ))}
          {onClose && (
            <Button variant="outline" size="sm" onClick={onClose}>
              Close preview
            </Button>
          )}
        </div>
      </div>

      <div className="flex-1 flex justify-center overflow-auto">
        <div
          className={cn(
            "w-full bg-gradient-to-br from-primary/5 via-background to-saffron/5 rounded-2xl border shadow-md-minimal p-6 min-h-[480px] flex flex-col",
            deviceClass
          )}
        >
          <Badge className="w-fit bg-primary/10 text-primary border-primary/20 gap-1 mb-4">
            <Leaf className="w-3 h-3" /> Wellness Profile
          </Badge>
          <Progress value={progress} className="h-1.5 mb-6" />
          <p className="text-[10px] text-muted-foreground mb-4">
            Step {step + 1} of {orderedQuestions.length || 1}
          </p>

          {!q ? (
            <p className="text-sm text-muted-foreground text-center py-12">
              Add questions to preview the patient journey.
            </p>
          ) : (
            <PreviewQuestion question={q} />
          )}

          <div className="mt-auto flex gap-2 pt-8">
            <Button
              variant="outline"
              size="sm"
              disabled={step === 0}
              onClick={() => setStep((s) => Math.max(0, s - 1))}
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button
              size="sm"
              className="flex-1"
              disabled={step >= orderedQuestions.length - 1}
              onClick={() => setStep((s) => Math.min(orderedQuestions.length - 1, s + 1))}
            >
              Continue <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

function PreviewQuestion({ question }: { question: QuestionnaireQuestion }) {
  const hasCards =
    question.options.length > 0 &&
    ["single_choice", "multi_select_cards", "sleep_quality", "food_habits", "exercise_frequency", "water_intake", "stress_level", "digestion_health", "mental_wellness"].includes(
      question.type
    )

  return (
    <div className="space-y-4 animate-in fade-in duration-300">
      <div>
        <h2 className="text-lg font-semibold leading-snug">{question.title}</h2>
        {question.description && (
          <p className="text-sm text-muted-foreground mt-1">{question.description}</p>
        )}
      </div>

      {question.type === "short_text" && <Input placeholder={question.placeholder || "Your answer"} />}
      {question.type === "paragraph" && (
        <Textarea rows={3} placeholder={question.placeholder || "Share more details..."} />
      )}
      {(question.type === "scale_slider" || question.type === "wellness_rating") && (
        <div className="px-2 pt-4">
          <Slider defaultValue={[5]} min={question.sliderMin ?? 1} max={question.sliderMax ?? 10} step={1} />
        </div>
      )}
      {hasCards && (
        <div className="grid grid-cols-2 gap-2">
          {question.options.map((o) => (
            <button
              key={o.id}
              type="button"
              className="p-3 rounded-xl border bg-card hover:border-primary/50 text-left transition-colors"
            >
              {o.icon && <span className="text-xl mb-1 block">{o.icon}</span>}
              <span className="text-xs font-medium">{o.label}</span>
            </button>
          ))}
        </div>
      )}
      {question.type === "yes_no" && (
        <div className="flex gap-2">
          {question.options.map((o) => (
            <Button key={o.id} variant="outline" className="flex-1">
              {o.label}
            </Button>
          ))}
        </div>
      )}
    </div>
  )
}
