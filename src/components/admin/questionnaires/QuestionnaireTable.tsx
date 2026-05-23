import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Archive, BarChart3, Copy, Eye, MoreHorizontal, Pencil } from "lucide-react"
import type { LifestyleQuestionnaire } from "@/types/questionnaire"

interface QuestionnaireTableProps {
  items: LifestyleQuestionnaire[]
  onDuplicate: (id: string) => void
  onArchive: (id: string) => void
}

export default function QuestionnaireTable({
  items,
  onDuplicate,
  onArchive,
}: QuestionnaireTableProps) {
  const navigate = useNavigate()

  const statusClass = (status: LifestyleQuestionnaire["status"]) => {
    const map = {
      published: "bg-primary/10 text-primary border-primary/20",
      draft: "bg-saffron/20 text-saffron-foreground border-saffron/30",
      scheduled: "bg-muted text-foreground border-border",
      archived: "bg-muted text-muted-foreground border-border",
    }
    return map[status]
  }

  if (items.length === 0) {
    return (
      <Card>
        <CardContent className="p-10 text-center">
          <p className="font-medium text-sm">No questionnaires yet</p>
          <p className="text-xs text-muted-foreground mt-1">
            Create your first wellness assessment journey.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/30">
                {["Form Name", "Questions", "Sections", "Completion", "Status", "Updated", ""].map(
                  (h) => (
                    <th
                      key={h || "a"}
                      className="text-left px-4 py-3 text-xs font-medium text-muted-foreground"
                    >
                      {h}
                    </th>
                  )
                )}
              </tr>
            </thead>
            <tbody>
              {items.map((q) => (
                <tr
                  key={q.id}
                  className="border-b last:border-0 hover:bg-muted/20 transition-colors cursor-pointer"
                  onClick={() => navigate(`/admin/lifestyle/questionnaires/${q.id}`)}
                >
                  <td className="px-4 py-3">
                    <div className="font-medium">{q.name}</div>
                    <div className="text-[10px] text-muted-foreground line-clamp-1 max-w-xs">
                      {q.description}
                    </div>
                  </td>
                  <td className="px-4 py-3">{q.questions.length}</td>
                  <td className="px-4 py-3">{q.sections.length}</td>
                  <td className="px-4 py-3">
                    {q.status === "published" ? `${q.analytics.completionRate}%` : "—"}
                  </td>
                  <td className="px-4 py-3">
                    <Badge className={`${statusClass(q.status)} text-[10px] capitalize`}>
                      {q.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{q.updatedAt}</td>
                  <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={() => navigate(`/admin/lifestyle/questionnaires/${q.id}/edit`)}
                        >
                          <Pencil className="w-3.5 h-3.5 mr-2" /> Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() =>
                            navigate(`/admin/lifestyle/questionnaires/${q.id}/edit?preview=1`)
                          }
                        >
                          <Eye className="w-3.5 h-3.5 mr-2" /> Preview
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => onDuplicate(q.id)}>
                          <Copy className="w-3.5 h-3.5 mr-2" /> Duplicate
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() =>
                            navigate(`/admin?tab=lifestyle&sub=analytics&q=${q.id}`)
                          }
                        >
                          <BarChart3 className="w-3.5 h-3.5 mr-2" /> Analytics
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        {q.status !== "archived" && (
                          <DropdownMenuItem
                            className="text-destructive"
                            onClick={() => onArchive(q.id)}
                          >
                            <Archive className="w-3.5 h-3.5 mr-2" /> Archive
                          </DropdownMenuItem>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
