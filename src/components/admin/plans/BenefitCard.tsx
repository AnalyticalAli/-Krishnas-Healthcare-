import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Trash2 } from "lucide-react"
import type { PlanBenefit } from "@/types/plan"

const SERVICE_OPTIONS = [
  { value: "general_consultation", label: "General Consultation" },
  { value: "specialist_consultation", label: "Specialist Consultation" },
  { value: "dietician", label: "Dietician Consultation" },
  { value: "follow_up", label: "Follow-up Session" },
  { value: "wellness_review", label: "Wellness Review" },
  { value: "lab_discount", label: "Lab Test Benefit" },
]

interface BenefitCardProps {
  benefit: PlanBenefit
  onChange: (benefit: PlanBenefit) => void
  onRemove: () => void
}

export default function BenefitCard({ benefit, onChange, onRemove }: BenefitCardProps) {
  const update = (patch: Partial<PlanBenefit>) => onChange({ ...benefit, ...patch })

  return (
    <div className="p-4 rounded-xl border bg-card space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div className="font-medium text-sm">Included Benefit</div>
        <Button type="button" variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={onRemove}>
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        <div className="space-y-1.5 sm:col-span-2">
          <Label className="text-xs">Service Type</Label>
          <Select
            value={benefit.serviceType}
            onValueChange={(v) => {
              const opt = SERVICE_OPTIONS.find((o) => o.value === v)
              update({
                serviceType: v as PlanBenefit["serviceType"],
                label: opt?.label ?? benefit.label,
              })
            }}
          >
            <SelectTrigger className="h-9 text-sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {SERVICE_OPTIONS.map((o) => (
                <SelectItem key={o.value} value={o.value}>
                  {o.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5 sm:col-span-2">
          <Label className="text-xs">Display Label</Label>
          <Input
            className="h-9 text-sm"
            value={benefit.label}
            onChange={(e) => update({ label: e.target.value })}
          />
        </div>

        <div className="space-y-1.5">
          <Label className="text-xs">Session Limit</Label>
          <Input
            type="number"
            min={1}
            className="h-9 text-sm"
            value={benefit.sessionLimit}
            onChange={(e) => update({ sessionLimit: Number(e.target.value) || 1 })}
          />
        </div>

        <div className="space-y-1.5">
          <Label className="text-xs">Coverage %</Label>
          <Input
            type="number"
            min={0}
            max={100}
            className="h-9 text-sm"
            value={benefit.coveragePercent}
            onChange={(e) => update({ coveragePercent: Number(e.target.value) || 0 })}
          />
        </div>

        <div className="space-y-1.5">
          <Label className="text-xs">Consultation Mode</Label>
          <Select
            value={benefit.consultationMode[0] ?? "video"}
            onValueChange={(v) =>
              update({ consultationMode: [v as PlanBenefit["consultationMode"][0]] })
            }
          >
            <SelectTrigger className="h-9 text-sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="video">Video</SelectItem>
              <SelectItem value="voice">Voice</SelectItem>
              <SelectItem value="clinic">Clinic</SelectItem>
              <SelectItem value="chat">Chat</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label className="text-xs">Applicable Specialization</Label>
          <Input
            className="h-9 text-sm"
            value={benefit.specialization}
            onChange={(e) => update({ specialization: e.target.value })}
            placeholder="e.g. Diabetes Management"
          />
        </div>

        <div className="flex items-center justify-between sm:col-span-2 p-3 rounded-lg bg-muted/40">
          <div>
            <div className="text-sm font-medium">Included free for patient</div>
            <div className="text-xs text-muted-foreground">Shows as fully covered benefit</div>
          </div>
          <Switch
            checked={benefit.includedFree}
            onCheckedChange={(checked) => update({ includedFree: checked })}
          />
        </div>
      </div>
    </div>
  )
}
