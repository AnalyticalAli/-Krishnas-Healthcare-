import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DEFAULT_SCORE_BANDS } from "@/types/questionnaire"
import { useQuestionnairesAdmin } from "@/context/QuestionnairesAdminContext"

export default function ScoringRulesPanel() {
  const { questionnaires } = useQuestionnairesAdmin()
  const published = questionnaires.find((q) => q.status === "published" && !q.isTemplate)

  const bands = published?.scoring.bands ?? DEFAULT_SCORE_BANDS

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Wellness scores and lifestyle categories — presented to patients and doctors, not raw formulas.
      </p>
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm">Lifestyle grading bands</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {bands.map((b) => (
            <div
              key={b.id}
              className="flex items-center justify-between p-3 rounded-xl border bg-muted/20"
            >
              <div>
                <div className="font-medium text-sm">{b.label}</div>
                <div className="text-xs text-muted-foreground">{b.description}</div>
              </div>
              <div className="text-sm font-mono text-primary">
                {b.min}–{b.max}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="p-4 text-xs text-muted-foreground">
          Each answer option maps to a wellness score contribution. Category weights (sleep, nutrition,
          activity, mental) roll up into the patient&apos;s lifestyle profile for doctor review.
        </CardContent>
      </Card>
    </div>
  )
}
