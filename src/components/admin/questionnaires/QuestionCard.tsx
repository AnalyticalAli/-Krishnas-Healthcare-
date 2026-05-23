import { Badge } from "@/components/ui/badge"
import { GripVertical } from "lucide-react"
import type { QuestionnaireQuestion } from "@/types/questionnaire"
import { QUESTION_BLOCKS } from "@/lib/questionnaires/question-blocks"
import { cn } from "@/lib/utils"

interface QuestionCardProps {
  question: QuestionnaireQuestion
  selected: boolean
  onSelect: () => void
  onDragStart: () => void
  onDragOver: (e: React.DragEvent) => void
  onDrop: () => void
}

export default function QuestionCard({
  question,
  selected,
  onSelect,
  onDragStart,
  onDragOver,
  onDrop,
}: QuestionCardProps) {
  const block = QUESTION_BLOCKS.find((b) => b.type === question.type)

  return (
    <div
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData("question-id", question.id)
        e.dataTransfer.effectAllowed = "move"
        onDragStart()
      }}
      onDragOver={(e) => {
        e.preventDefault()
        onDragOver(e)
      }}
      onDrop={(e) => {
        e.preventDefault()
        onDrop()
      }}
      onClick={onSelect}
      className={cn(
        "group flex gap-2 p-4 rounded-xl border bg-card cursor-pointer transition-all",
        selected
          ? "border-primary ring-2 ring-primary/20 shadow-sm-minimal"
          : "hover:border-primary/30 hover:shadow-sm-minimal"
      )}
    >
      <GripVertical className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5 opacity-0 group-hover:opacity-100 cursor-grab" />
      <div className="flex-1 min-w-0 space-y-2">
        <div className="flex items-center gap-2 flex-wrap">
          <Badge variant="outline" className="text-[10px]">
            {block?.label ?? question.type}
          </Badge>
          {question.required && (
            <Badge className="bg-saffron/20 text-saffron-foreground text-[10px]">Required</Badge>
          )}
          {question.categoryTag && (
            <span className="text-[10px] text-muted-foreground">#{question.categoryTag}</span>
          )}
        </div>
        <p className="font-medium text-sm">{question.title || "Untitled question"}</p>
        {question.description && (
          <p className="text-xs text-muted-foreground line-clamp-1">{question.description}</p>
        )}
        {question.options.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {question.options.slice(0, 3).map((o) => (
              <span key={o.id} className="text-[10px] px-2 py-0.5 rounded-full bg-muted">
                {o.icon} {o.label}
              </span>
            ))}
            {question.options.length > 3 && (
              <span className="text-[10px] text-muted-foreground">+{question.options.length - 3}</span>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
