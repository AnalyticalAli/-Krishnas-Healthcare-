import { QUESTION_BLOCKS } from "@/lib/questionnaires/question-blocks"
import type { QuestionType } from "@/types/questionnaire"
import { cn } from "@/lib/utils"

interface QuestionTypeLibraryProps {
  onAddBlock: (type: QuestionType) => void
}

export default function QuestionTypeLibrary({ onAddBlock }: QuestionTypeLibraryProps) {
  const groups = [
    { key: "basic", label: "Basic" },
    { key: "choice", label: "Choices" },
    { key: "wellness", label: "Wellness Blocks" },
  ] as const

  return (
    <div className="space-y-4 h-full overflow-y-auto pr-1">
      <div>
        <h3 className="text-sm font-semibold">Question blocks</h3>
        <p className="text-[10px] text-muted-foreground mt-0.5">Drag or click to add</p>
      </div>
      {groups.map((g) => (
        <div key={g.key}>
          <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-wide mb-2">
            {g.label}
          </p>
          <div className="space-y-1.5">
            {QUESTION_BLOCKS.filter((b) => b.category === g.key).map((block) => (
              <button
                key={block.type}
                type="button"
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.setData("question-type", block.type)
                  e.dataTransfer.effectAllowed = "copy"
                }}
                onClick={() => onAddBlock(block.type)}
                className={cn(
                  "w-full flex items-start gap-2.5 p-2.5 rounded-lg border bg-card text-left",
                  "hover:border-primary/40 hover:bg-primary/5 transition-colors cursor-grab active:cursor-grabbing"
                )}
              >
                <span className="w-7 h-7 rounded-md bg-muted flex items-center justify-center text-xs shrink-0">
                  {block.icon}
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-medium">{block.label}</div>
                  <div className="text-[10px] text-muted-foreground">{block.description}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
