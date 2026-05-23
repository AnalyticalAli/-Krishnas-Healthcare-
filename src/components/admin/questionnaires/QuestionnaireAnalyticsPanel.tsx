import { useSearchParams } from "react-router-dom"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from "recharts"
import { useQuestionnairesAdmin } from "@/context/QuestionnairesAdminContext"

const CHART_COLORS = ["hsl(var(--primary))", "hsl(var(--saffron))", "hsl(var(--muted-foreground))"]

export default function QuestionnaireAnalyticsPanel() {
  const [searchParams] = useSearchParams()
  const focusId = searchParams.get("q")
  const { questionnaires } = useQuestionnairesAdmin()
  const published = questionnaires.filter((q) => q.status === "published" && !q.isTemplate)
  const focus = focusId ? questionnaires.find((q) => q.id === focusId) : published[0]

  const dropOff = focus?.questions.find((q) => q.id === focus.analytics.dropOffQuestionId)

  const categoryData =
    focus?.analytics.categoryDistribution.map((c) => ({
      name: c.category,
      value: c.percent,
    })) ?? []

  return (
    <div className="space-y-6">
      <p className="text-sm text-muted-foreground">
        Insights for {focus?.name ?? "all published assessments"} — completion, scores, and drop-offs.
      </p>

      {focus && (
        <>
          <div className="grid sm:grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-primary">{focus.analytics.completionRate}%</div>
                <div className="text-xs text-muted-foreground">Completion rate</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold">{focus.analytics.avgScore}</div>
                <div className="text-xs text-muted-foreground">Average wellness score</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold">{focus.analytics.totalResponses}</div>
                <div className="text-xs text-muted-foreground">Total responses</div>
              </CardContent>
            </Card>
          </div>

          <div className="grid lg:grid-cols-2 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Lifestyle category distribution</CardTitle>
              </CardHeader>
              <CardContent className="h-56">
                {categoryData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={categoryData} layout="vertical" margin={{ left: 8, right: 8 }}>
                      <XAxis type="number" hide />
                      <YAxis type="category" dataKey="name" width={100} tick={{ fontSize: 11 }} />
                      <Tooltip />
                      <Bar dataKey="value" radius={4}>
                        {categoryData.map((_, i) => (
                          <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <p className="text-xs text-muted-foreground">No response data yet.</p>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Drop-off insights</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {dropOff ? (
                  <>
                    <p className="text-sm">
                      Most patients leave at: <strong>{dropOff.title}</strong>
                    </p>
                    <Progress value={34} className="h-2" />
                    <p className="text-xs text-muted-foreground">34% abandon after this question</p>
                  </>
                ) : (
                  <p className="text-sm text-muted-foreground">No significant drop-off detected.</p>
                )}
                <div className="space-y-2 pt-2 border-t">
                  <p className="text-xs font-medium">Per-question completion</p>
                  {focus.questions.slice(0, 4).map((q, i) => (
                    <div key={q.id} className="space-y-1">
                      <div className="flex justify-between text-[10px] text-muted-foreground">
                        <span className="truncate pr-2">{q.title.slice(0, 40)}…</span>
                        <span>{95 - i * 8}%</span>
                      </div>
                      <Progress value={95 - i * 8} className="h-1" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="p-4 text-xs text-muted-foreground">
              Doctor portal integration: completed profiles will show wellness score, category summary,
              and flagged lifestyle indicators during consultation prep.
            </CardContent>
          </Card>
        </>
      )}
    </div>
  )
}
