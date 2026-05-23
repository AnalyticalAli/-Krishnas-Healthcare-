import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Plus, Trash2 } from "lucide-react"
import type { QuestionOption } from "@/types/questionnaire"

interface ScoreConfiguratorProps {
  options: QuestionOption[]
  onUpdateOption: (id: string, field: "label" | "score", value: string | number) => void
  onAddOption: () => void
  onRemoveOption: (id: string) => void
}

export default function ScoreConfigurator({
  options,
  onUpdateOption,
  onAddOption,
  onRemoveOption,
}: ScoreConfiguratorProps) {
  return (
    <div className="space-y-3">
      <div>
        <Label className="text-xs font-semibold">Answer scoring</Label>
        <p className="text-[10px] text-muted-foreground mt-0.5">
          Map answers to wellness points — used for lifestyle grade, not shown as math to patients.
        </p>
      </div>
      {options.map((o) => (
        <div key={o.id} className="flex gap-2 items-center">
          <Input
            className="h-8 text-xs flex-1"
            value={o.label}
            onChange={(e) => onUpdateOption(o.id, "label", e.target.value)}
          />
          <Input
            type="number"
            className="h-8 text-xs w-16"
            value={o.score}
            onChange={(e) => onUpdateOption(o.id, "score", Number(e.target.value) || 0)}
          />
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 shrink-0"
            onClick={() => onRemoveOption(o.id)}
          >
            <Trash2 className="w-3.5 h-3.5" />
          </Button>
        </div>
      ))}
      <Button variant="outline" size="sm" className="w-full gap-1 h-8 text-xs" onClick={onAddOption}>
        <Plus className="w-3.5 h-3.5" /> Add answer
      </Button>
    </div>
  )
}
