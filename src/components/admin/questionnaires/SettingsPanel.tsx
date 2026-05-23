import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Plus, Trash2 } from "lucide-react"
import type {
  ConditionalRule,
  LifestyleQuestionnaire,
  QuestionnaireQuestion,
} from "@/types/questionnaire"
import ConditionalLogicBuilder from "./ConditionalLogicBuilder"
import ScoreConfigurator from "./ScoreConfigurator"

interface SettingsPanelProps {
  questionnaire: LifestyleQuestionnaire
  selectedQuestion: QuestionnaireQuestion | null
  onUpdateQuestion: (q: QuestionnaireQuestion) => void
  onUpdateQuestionnaire: (q: LifestyleQuestionnaire) => void
  onDeleteQuestion: (id: string) => void
  onDuplicateQuestion: (id: string) => void
}

export default function SettingsPanel({
  questionnaire,
  selectedQuestion,
  onUpdateQuestion,
  onUpdateQuestionnaire,
  onDeleteQuestion,
  onDuplicateQuestion,
}: SettingsPanelProps) {
  if (!selectedQuestion) {
    return (
      <div className="text-sm text-muted-foreground p-4 text-center">
        Select a question on the canvas to edit properties, scoring, and logic.
      </div>
    )
  }

  const patch = (p: Partial<QuestionnaireQuestion>) =>
    onUpdateQuestion({ ...selectedQuestion, ...p })

  const updateOption = (optId: string, field: "label" | "score", value: string | number) => {
    onUpdateQuestion({
      ...selectedQuestion,
      options: selectedQuestion.options.map((o) =>
        o.id === optId ? { ...o, [field]: value } : o
      ),
    })
  }

  const addOption = () => {
    onUpdateQuestion({
      ...selectedQuestion,
      options: [
        ...selectedQuestion.options,
        { id: `opt-${Date.now()}`, label: "New option", score: 5 },
      ],
    })
  }

  const removeOption = (optId: string) => {
    onUpdateQuestion({
      ...selectedQuestion,
      options: selectedQuestion.options.filter((o) => o.id !== optId),
    })
  }

  const addLogicRule = (rule: ConditionalRule) => {
    onUpdateQuestionnaire({
      ...questionnaire,
      logicRules: [...questionnaire.logicRules, rule],
    })
  }

  const removeLogicRule = (ruleId: string) => {
    onUpdateQuestionnaire({
      ...questionnaire,
      logicRules: questionnaire.logicRules.filter((r) => r.id !== ruleId),
    })
  }

  const hasOptions = selectedQuestion.options.length > 0

  return (
    <div className="space-y-4 h-full overflow-y-auto pr-1">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold">Question settings</h3>
        <div className="flex gap-1">
          <Button
            variant="ghost"
            size="sm"
            className="h-7 text-xs"
            onClick={() => onDuplicateQuestion(selectedQuestion.id)}
          >
            Duplicate
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="h-7 text-xs text-destructive"
            onClick={() => onDeleteQuestion(selectedQuestion.id)}
          >
            <Trash2 className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>

      <div className="space-y-1.5">
        <Label className="text-xs">Question title</Label>
        <Input value={selectedQuestion.title} onChange={(e) => patch({ title: e.target.value })} />
      </div>
      <div className="space-y-1.5">
        <Label className="text-xs">Description</Label>
        <Textarea
          rows={2}
          value={selectedQuestion.description}
          onChange={(e) => patch({ description: e.target.value })}
        />
      </div>
      <div className="space-y-1.5">
        <Label className="text-xs">Helper text</Label>
        <Input
          value={selectedQuestion.helperText}
          onChange={(e) => patch({ helperText: e.target.value })}
        />
      </div>
      <div className="space-y-1.5">
        <Label className="text-xs">Category tag</Label>
        <Input
          value={selectedQuestion.categoryTag}
          onChange={(e) => patch({ categoryTag: e.target.value })}
          placeholder="sleep, nutrition, mental..."
        />
      </div>
      <div className="flex items-center justify-between py-2">
        <Label className="text-xs">Required</Label>
        <Switch checked={selectedQuestion.required} onCheckedChange={(c) => patch({ required: c })} />
      </div>

      {hasOptions && (
        <>
          <Separator />
          <ScoreConfigurator
            options={selectedQuestion.options}
            onUpdateOption={updateOption}
            onAddOption={addOption}
            onRemoveOption={removeOption}
          />
        </>
      )}

      <Separator />
      <ConditionalLogicBuilder
        questionnaire={questionnaire}
        selectedQuestionId={selectedQuestion.id}
        rules={questionnaire.logicRules.filter(
          (r) => r.sourceQuestionId === selectedQuestion.id
        )}
        onAddRule={addLogicRule}
        onRemoveRule={removeLogicRule}
      />
    </div>
  )
}
