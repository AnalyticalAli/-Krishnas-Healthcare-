import { Navigate, useNavigate, useParams } from "react-router-dom"
import AdminLayout from "@/components/admin/AdminLayout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ChevronLeft, Pencil, BarChart3 } from "lucide-react"
import { useQuestionnairesAdmin } from "@/context/QuestionnairesAdminContext"
import LivePreview from "@/components/admin/questionnaires/LivePreview"
import { useState } from "react"

export default function AdminQuestionnaireDetailPage() {
  const { questionnaireId } = useParams()
  const navigate = useNavigate()
  const { getQuestionnaire } = useQuestionnairesAdmin()
  const [preview, setPreview] = useState(false)
  const q = questionnaireId ? getQuestionnaire(questionnaireId) : undefined

  if (!q) return <Navigate to="/admin?tab=lifestyle&sub=questionnaires" replace />

  if (preview) {
    return (
      <AdminLayout
        activeTab="lifestyle"
        onTabChange={(tab) => navigate(`/admin?tab=${tab}`)}
        title="Preview"
        subtitle={q.name}
      >
        <LivePreview questionnaire={q} onClose={() => setPreview(false)} embedded />
      </AdminLayout>
    )
  }

  return (
    <AdminLayout
      activeTab="lifestyle"
      onTabChange={(tab) => navigate(`/admin?tab=${tab}`)}
      title={q.name}
      subtitle="Questionnaire overview"
    >
      <div className="space-y-6">
        <div className="flex flex-wrap gap-2">
          <Button variant="ghost" size="sm" onClick={() => navigate("/admin?tab=lifestyle&sub=questionnaires")}>
            <ChevronLeft className="w-4 h-4" /> Back
          </Button>
          <Button size="sm" className="gap-1.5" onClick={() => navigate(`/admin/lifestyle/questionnaires/${q.id}/edit`)}>
            <Pencil className="w-3.5 h-3.5" /> Edit in builder
          </Button>
          <Button size="sm" variant="outline" onClick={() => setPreview(true)}>
            Patient preview
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="gap-1.5"
            onClick={() => navigate(`/admin?tab=lifestyle&sub=analytics&q=${q.id}`)}
          >
            <BarChart3 className="w-3.5 h-3.5" /> Analytics
          </Button>
        </div>

        <div className="flex gap-2 flex-wrap">
          <Badge className="capitalize">{q.status}</Badge>
          <Badge variant="outline">v{q.version}</Badge>
          <Badge variant="outline">{q.questions.length} questions</Badge>
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-primary">{q.analytics.completionRate}%</div>
              <div className="text-xs text-muted-foreground">Completion rate</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-2xl font-bold">{q.analytics.avgScore}</div>
              <div className="text-xs text-muted-foreground">Avg. wellness score</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-2xl font-bold">{q.analytics.totalResponses}</div>
              <div className="text-xs text-muted-foreground">Responses</div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Sections & questions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {q.sections.map((sec) => (
              <div key={sec.id}>
                <p className="font-medium text-sm">{sec.title}</p>
                <p className="text-xs text-muted-foreground mb-2">{sec.description}</p>
                <ul className="space-y-1">
                  {q.questions
                    .filter((x) => x.sectionId === sec.id)
                    .map((question) => (
                      <li key={question.id} className="text-xs flex justify-between py-1 border-b last:border-0">
                        <span>{question.title}</span>
                        <span className="text-muted-foreground">{question.type.replace(/_/g, " ")}</span>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-primary/20 bg-primary/5">
          <CardContent className="p-4">
            <p className="text-sm font-medium mb-2">Doctor consultation prep (coming soon)</p>
            <p className="text-xs text-muted-foreground">
              Completed profiles will surface wellness score, lifestyle category, and flagged habits in the
              doctor portal before video consults.
            </p>
            <div className="mt-3 space-y-1">
              <div className="flex justify-between text-[10px]">
                <span>Profile readiness</span>
                <span>Ready for integration</span>
              </div>
              <Progress value={72} className="h-1" />
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}
