import { useSearchParams } from "react-router-dom"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { LIFESTYLE_SUB_MODULES, type LifestyleSubModule } from "@/types/questionnaire"
import QuestionnaireDashboard from "./QuestionnaireDashboard"
import CategoriesPanel from "./CategoriesPanel"
import ScoringRulesPanel from "./ScoringRulesPanel"
import TemplatesPanel from "./TemplatesPanel"
import PublishedFormsPanel from "./PublishedFormsPanel"
import QuestionnaireAnalyticsPanel from "./QuestionnaireAnalyticsPanel"

export default function LifestyleHub() {
  const [searchParams, setSearchParams] = useSearchParams()
  const sub = (searchParams.get("sub") as LifestyleSubModule) || "questionnaires"

  const setSub = (id: LifestyleSubModule) => {
    setSearchParams({ tab: "lifestyle", sub: id })
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold">Lifestyle Assessments</h2>
        <p className="text-sm text-muted-foreground">
          Design guided wellness questionnaires for patient profiling and Ayurvedic consultations.
        </p>
      </div>

      <Tabs value={sub} onValueChange={(v) => setSub(v as LifestyleSubModule)}>
        <TabsList className="h-auto flex-wrap gap-1 bg-muted/50 p-1">
          {LIFESTYLE_SUB_MODULES.map((m) => (
            <TabsTrigger key={m.id} value={m.id} className="text-xs sm:text-sm">
              {m.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {sub === "questionnaires" && <QuestionnaireDashboard />}
      {sub === "categories" && <CategoriesPanel />}
      {sub === "scoring" && <ScoringRulesPanel />}
      {sub === "templates" && <TemplatesPanel />}
      {sub === "published" && <PublishedFormsPanel />}
      {sub === "analytics" && <QuestionnaireAnalyticsPanel />}
    </div>
  )
}
