import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Copy, Pencil } from "lucide-react"
import { useQuestionnairesAdmin } from "@/context/QuestionnairesAdminContext"
import { toast } from "sonner"

export default function TemplatesPanel() {
  const navigate = useNavigate()
  const { questionnaires, createFromTemplate } = useQuestionnairesAdmin()
  const templates = questionnaires.filter((q) => q.isTemplate)

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Reusable assessment templates for diabetes, stress, family wellness, and more.
      </p>
      <div className="grid sm:grid-cols-2 gap-4">
        {templates.map((tpl) => (
          <Card key={tpl.id}>
            <CardHeader className="pb-2">
              <div className="flex justify-between gap-2">
                <CardTitle className="text-sm">{tpl.name}</CardTitle>
                {tpl.templateCategory && (
                  <Badge variant="outline" className="text-[10px] shrink-0">
                    {tpl.templateCategory}
                  </Badge>
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-xs text-muted-foreground">{tpl.description}</p>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  className="flex-1 gap-1"
                  onClick={() => {
                    const created = createFromTemplate(tpl.id)
                    if (created) {
                      toast.success("Created from template")
                      navigate(`/admin/lifestyle/questionnaires/${created.id}/edit`)
                    }
                  }}
                >
                  <Copy className="w-3.5 h-3.5" /> Use Template
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => navigate(`/admin/lifestyle/questionnaires/${tpl.id}/edit`)}
                >
                  <Pencil className="w-3.5 h-3.5" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      {templates.length === 0 && (
        <p className="text-sm text-muted-foreground text-center py-8">No templates yet.</p>
      )}
    </div>
  )
}
