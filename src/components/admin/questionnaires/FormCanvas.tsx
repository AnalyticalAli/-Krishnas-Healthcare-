import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Plus, ChevronDown, ChevronRight } from "lucide-react"
import type { LifestyleQuestionnaire, QuestionnaireSection } from "@/types/questionnaire"
import QuestionCard from "./QuestionCard"
import type { QuestionType } from "@/types/questionnaire"

interface FormCanvasProps {
  questionnaire: LifestyleQuestionnaire
  selectedQuestionId: string | null
  dragQuestionId: string | null
  onSelectQuestion: (id: string) => void
  onSetDragQuestion: (id: string | null) => void
  onReorderQuestions: (fromId: string, toId: string) => void
  onUpdateSection: (section: QuestionnaireSection) => void
  onToggleSection: (sectionId: string) => void
  onAddSection: () => void
  onDropBlock: (type: QuestionType, sectionId: string) => void
}

export default function FormCanvas({
  questionnaire,
  selectedQuestionId,
  dragQuestionId,
  onSelectQuestion,
  onSetDragQuestion,
  onReorderQuestions,
  onUpdateSection,
  onToggleSection,
  onAddSection,
  onDropBlock,
}: FormCanvasProps) {
  const handleCanvasDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = "copy"
  }

  const handleSectionDrop = (e: React.DragEvent, sectionId: string) => {
    e.preventDefault()
    const type = e.dataTransfer.getData("question-type") as QuestionType
    if (type) onDropBlock(type, sectionId)
  }

  return (
    <div
      className="space-y-6 min-h-[400px]"
      onDragOver={handleCanvasDragOver}
    >
      <p className="text-xs text-muted-foreground mb-2">
        Form canvas — drag blocks from the left panel into a section
      </p>

      {questionnaire.sections.map((section) => {
        const sectionQuestions = questionnaire.questions
          .filter((q) => q.sectionId === section.id)
          .sort((a, b) => a.order - b.order)

        return (
          <div
            key={section.id}
            className="rounded-xl border bg-muted/20 overflow-hidden"
            onDragOver={handleCanvasDragOver}
            onDrop={(e) => handleSectionDrop(e, section.id)}
          >
            <div className="p-4 bg-card border-b space-y-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className="text-muted-foreground"
                  onClick={() => onToggleSection(section.id)}
                >
                  {section.collapsed ? (
                    <ChevronRight className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>
                <Input
                  className="font-semibold text-sm h-8 border-0 bg-transparent shadow-none focus-visible:ring-0"
                  value={section.title}
                  onChange={(e) =>
                    onUpdateSection({ ...section, title: e.target.value })
                  }
                />
              </div>
              <Textarea
                rows={1}
                className="text-xs resize-none min-h-0 border-0 bg-muted/30"
                placeholder="Section description (optional)"
                value={section.description}
                onChange={(e) =>
                  onUpdateSection({ ...section, description: e.target.value })
                }
              />
            </div>

            {!section.collapsed && (
              <div className="p-4 space-y-3 min-h-[80px]">
                {sectionQuestions.length === 0 ? (
                  <div className="border-2 border-dashed rounded-xl py-10 text-center text-sm text-muted-foreground">
                    Drop a question block here
                  </div>
                ) : (
                  sectionQuestions.map((q) => (
                    <QuestionCard
                      key={q.id}
                      question={q}
                      selected={selectedQuestionId === q.id}
                      onSelect={() => onSelectQuestion(q.id)}
                      onDragStart={() => onSetDragQuestion(q.id)}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={() => {
                        if (dragQuestionId && dragQuestionId !== q.id) {
                          onReorderQuestions(dragQuestionId, q.id)
                        }
                      }}
                    />
                  ))
                )}
              </div>
            )}
          </div>
        )
      })}

      <Button variant="outline" className="w-full gap-2 border-dashed" onClick={onAddSection}>
        <Plus className="w-4 h-4" /> Add Section
      </Button>
    </div>
  )
}
