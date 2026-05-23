import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Check, Leaf } from "lucide-react"
import type { HealthcarePlan } from "@/types/plan"
import { formatINR, getPayablePrice } from "@/lib/plans/plan-utils"

interface PatientPlanPreviewProps {
  plan: HealthcarePlan
  compact?: boolean
  showBookingHint?: boolean
}

export default function PatientPlanPreview({
  plan,
  compact = false,
  showBookingHint = true,
}: PatientPlanPreviewProps) {
  const payable = getPayablePrice(plan)
  const totalSessions = plan.benefits.reduce((s, b) => s + b.sessionLimit, 0)
  const sampleRemaining = Math.max(1, Math.floor(totalSessions / 2))

  return (
    <div className={compact ? "space-y-3" : "space-y-4"}>
      <div
        className={`relative rounded-2xl border-2 bg-card overflow-hidden ${
          plan.pricing.offerTag === "Most Popular"
            ? "border-primary shadow-md"
            : "border-border"
        }`}
      >
        {plan.pricing.offerTag && (
          <div
            className={`text-center text-xs font-semibold py-1.5 ${
              plan.pricing.offerTag === "Most Popular"
                ? "bg-primary text-primary-foreground"
                : "bg-saffron text-saffron-foreground"
            }`}
          >
            {plan.pricing.offerTag}
          </div>
        )}
        <div className="p-5 space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
              <Leaf className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-bold text-lg">{plan.basic.name || "Plan Name"}</h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                {plan.basic.description.slice(0, 100) || "Plan description"}
              </p>
            </div>
          </div>

          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-primary">{formatINR(payable)}</span>
            {plan.pricing.discountPrice && plan.pricing.price > plan.pricing.discountPrice && (
              <span className="text-sm text-muted-foreground line-through">
                {formatINR(plan.pricing.price)}
              </span>
            )}
            <span className="text-xs text-muted-foreground ml-auto">
              / {plan.validity.durationLabel}
            </span>
          </div>

          <ul className="space-y-2">
            {plan.benefits.length === 0 ? (
              <li className="text-xs text-muted-foreground italic">No benefits configured yet</li>
            ) : (
              plan.benefits.map((b) => (
                <li key={b.id} className="flex items-start gap-2 text-xs">
                  <Check className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                  <span>
                    {b.label} — {b.sessionLimit} session{b.sessionLimit !== 1 ? "s" : ""}
                    {b.includedFree ? " · Included" : ` · ${b.coveragePercent}% covered`}
                  </span>
                </li>
              ))
            )}
          </ul>

          {!compact && (
            <Button className="w-full bg-primary text-primary-foreground" size="sm" disabled>
              Get Started
            </Button>
          )}
        </div>
      </div>

      {showBookingHint && plan.benefits.length > 0 && (
        <Card className="border-primary/20 bg-primary/5">
          <CardContent className="p-4 space-y-3">
            <p className="text-xs font-medium text-primary">
              Covered under your {plan.basic.name || "Care Plan"}
            </p>
            <p className="text-sm">
              {sampleRemaining} free consultation{sampleRemaining !== 1 ? "s" : ""} remaining
            </p>
            <div className="space-y-1">
              <div className="flex justify-between text-[10px] text-muted-foreground">
                <span>Session usage</span>
                <span>
                  {totalSessions - sampleRemaining} / {totalSessions} used
                </span>
              </div>
              <Progress
                value={((totalSessions - sampleRemaining) / totalSessions) * 100}
                className="h-1.5"
              />
            </div>
            <Badge variant="outline" className="text-[10px] bg-background">
              Eligible for {plan.benefits[0]?.consultationMode.join(", ") || "video"} booking
            </Badge>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
