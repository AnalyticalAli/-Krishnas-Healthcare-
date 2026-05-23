import { useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, Search, ClipboardList, FileEdit, CheckCircle2, HelpCircle, TrendingUp } from "lucide-react"
import { useQuestionnairesAdmin } from "@/context/QuestionnairesAdminContext"
import QuestionnaireTable from "./QuestionnaireTable"
import type { QuestionnaireStatus } from "@/types/questionnaire"
import { toast } from "sonner"

export default function QuestionnaireDashboard() {
  const navigate = useNavigate()
  const { questionnaires, duplicateQuestionnaire, archiveQuestionnaire } = useQuestionnairesAdmin()
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState<QuestionnaireStatus | "all">("all")
  const [sort, setSort] = useState("recent")

  const nonTemplates = questionnaires.filter((q) => !q.isTemplate)

  const filtered = useMemo(() => {
    let list = [...nonTemplates]
    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(
        (x) =>
          x.name.toLowerCase().includes(q) ||
          x.description.toLowerCase().includes(q)
      )
    }
    if (statusFilter !== "all") list = list.filter((x) => x.status === statusFilter)
    if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name))
    else list.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    return list
  }, [nonTemplates, search, statusFilter, sort])

  const published = nonTemplates.filter((q) => q.status === "published")
  const drafts = nonTemplates.filter((q) => q.status === "draft")
  const totalQuestions = nonTemplates.reduce((s, q) => s + q.questions.length, 0)
  const avgCompletion =
    published.length > 0
      ? Math.round(published.reduce((s, q) => s + q.analytics.completionRate, 0) / published.length)
      : 0

  const mostUsed = [...published].sort(
    (a, b) => b.analytics.totalResponses - a.analytics.totalResponses
  )[0]

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between gap-3">
        <div />
        <Button className="gap-2" onClick={() => navigate("/admin/lifestyle/questionnaires/new")}>
          <Plus className="w-4 h-4" /> Create New Questionnaire
        </Button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {[
          { label: "Active Forms", value: published.length, icon: CheckCircle2, sub: "Published & live" },
          { label: "Draft Forms", value: drafts.length, icon: FileEdit, sub: "In progress" },
          { label: "Total Questions", value: totalQuestions, icon: HelpCircle, sub: "Across all forms" },
          { label: "Avg. Completion", value: `${avgCompletion}%`, icon: TrendingUp, sub: "Patient finish rate" },
          {
            label: "Most Used",
            value: mostUsed?.name.slice(0, 12) ?? "—",
            icon: ClipboardList,
            sub: mostUsed ? `${mostUsed.analytics.totalResponses} responses` : "No data yet",
          },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="p-4">
              <s.icon className="w-4 h-4 text-primary mb-2" />
              <div className="text-xl font-bold truncate">{s.value}</div>
              <div className="text-xs text-muted-foreground">{s.label}</div>
              <div className="text-[10px] text-primary mt-0.5 truncate">{s.sub}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="w-3.5 h-3.5 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
          <Input
            placeholder="Search questionnaires..."
            className="pl-8 h-9 text-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select
          className="h-9 rounded-md border border-input bg-background px-3 text-sm"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="recent">Sort: Recent</option>
          <option value="name">Sort: Name</option>
        </select>
      </div>

      <Tabs value={statusFilter} onValueChange={(v) => setStatusFilter(v as QuestionnaireStatus | "all")}>
        <TabsList className="h-9">
          <TabsTrigger value="all" className="text-xs">All</TabsTrigger>
          <TabsTrigger value="published" className="text-xs">Published</TabsTrigger>
          <TabsTrigger value="draft" className="text-xs">Draft</TabsTrigger>
          <TabsTrigger value="scheduled" className="text-xs">Scheduled</TabsTrigger>
          <TabsTrigger value="archived" className="text-xs">Archived</TabsTrigger>
        </TabsList>
      </Tabs>

      <QuestionnaireTable
        items={filtered}
        onDuplicate={(id) => {
          duplicateQuestionnaire(id)
          toast.success("Questionnaire duplicated")
        }}
        onArchive={(id) => {
          archiveQuestionnaire(id)
          toast.success("Questionnaire archived")
        }}
      />
    </div>
  )
}
