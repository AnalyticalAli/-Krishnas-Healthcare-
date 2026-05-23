import { useNavigate } from "react-router-dom"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink } from "lucide-react"
import { useQuestionnairesAdmin } from "@/context/QuestionnairesAdminContext"

export default function PublishedFormsPanel() {
  const navigate = useNavigate()
  const { questionnaires } = useQuestionnairesAdmin()
  const published = questionnaires.filter((q) => q.status === "published" && !q.isTemplate)

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Live assessments patients complete before consultation. Linked to wellness profiling flow.
      </p>
      <div className="space-y-3">
        {published.map((q) => (
          <Card key={q.id}>
            <CardContent className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="font-medium text-sm flex items-center gap-2">
                  {q.name}
                  <Badge className="bg-primary/10 text-primary text-[10px]">Live</Badge>
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">
                  v{q.version} · {q.questions.length} questions · {q.analytics.completionRate}%
                  completion
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  className="gap-1"
                  onClick={() => navigate("/lifestyle-profile")}
                >
                  <ExternalLink className="w-3.5 h-3.5" /> Patient flow
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => navigate(`/admin/lifestyle/questionnaires/${q.id}`)}
                >
                  Manage
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
        {published.length === 0 && (
          <p className="text-center text-sm text-muted-foreground py-8">No published forms yet.</p>
        )}
      </div>
    </div>
  )
}
