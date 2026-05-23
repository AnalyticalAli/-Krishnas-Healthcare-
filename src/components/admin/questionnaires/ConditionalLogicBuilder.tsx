import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Plus, Trash2 } from "lucide-react"
import type { ConditionalRule, LifestyleQuestionnaire } from "@/types/questionnaire"

interface ConditionalLogicBuilderProps {
  questionnaire: LifestyleQuestionnaire
  selectedQuestionId: string
  rules: ConditionalRule[]
  onAddRule: (rule: ConditionalRule) => void
  onRemoveRule: (id: string) => void
}

export default function ConditionalLogicBuilder({
  questionnaire,
  selectedQuestionId,
  rules,
  onAddRule,
  onRemoveRule,
}: ConditionalLogicBuilderProps) {
  const otherQuestions = questionnaire.questions.filter((q) => q.id !== selectedQuestionId)

  return (
    <div className="space-y-3">
      <div>
        <Label className="text-xs font-semibold">Conditional flow</Label>
        <p className="text-[10px] text-muted-foreground mt-0.5">
          Show or skip questions based on answers — simple branching only.
        </p>
      </div>
      {rules.map((rule) => (
        <div key={rule.id} className="p-2.5 rounded-lg border bg-muted/30 text-xs space-y-2">
          <p>
            If answer <strong>{rule.operator.replace("_", " ")}</strong> &quot;{rule.value}&quot;
          </p>
          <p className="text-muted-foreground">
            → {rule.action.replace("_", " ")}
            {rule.targetQuestionId &&
              `: ${questionnaire.questions.find((q) => q.id === rule.targetQuestionId)?.title.slice(0, 30)}…`}
          </p>
          <Button
            variant="ghost"
            size="sm"
            className="h-6 text-destructive px-2"
            onClick={() => onRemoveRule(rule.id)}
          >
            <Trash2 className="w-3 h-3" />
          </Button>
        </div>
      ))}
      <Button
        variant="outline"
        size="sm"
        className="w-full h-8 text-xs gap-1"
        onClick={() => {
          onAddRule({
            id: `rule-${Date.now()}`,
            sourceQuestionId: selectedQuestionId,
            operator: "equals",
            value: "",
            action: "show_question",
            targetQuestionId: otherQuestions[0]?.id,
          })
        }}
      >
        <Plus className="w-3.5 h-3.5" /> Add rule
      </Button>
      {rules.length === 0 && (
        <p className="text-[10px] text-muted-foreground italic">
          Example: If &quot;Diabetes&quot; selected → show sugar intake questions
        </p>
      )}
    </div>
  )
}
