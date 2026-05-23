import type { HealthcarePlan, PlanWizardStep } from "@/types/plan"
import { WIZARD_STEPS } from "@/types/plan"

export function formatINR(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount)
}

export function getPayablePrice(plan: Pick<HealthcarePlan, "pricing">) {
  return plan.pricing.discountPrice ?? plan.pricing.price
}

export function getBenefitCountLabel(plan: HealthcarePlan) {
  const total = plan.benefits.reduce((sum, b) => sum + b.sessionLimit, 0)
  return `${plan.benefits.length} benefit${plan.benefits.length !== 1 ? "s" : ""} · ${total} sessions`
}

export function validateWizardStep(
  step: PlanWizardStep,
  plan: HealthcarePlan
): { valid: boolean; issues: string[] } {
  const issues: string[] = []

  switch (step) {
    case "basic":
      if (!plan.basic.name.trim()) issues.push("Plan name is required")
      if (!plan.basic.description.trim()) issues.push("Description is required")
      if (plan.basic.description.length > 280) issues.push("Description exceeds 280 characters")
      break
    case "pricing":
      if (plan.pricing.price <= 0) issues.push("Set a valid plan price")
      break
    case "benefits":
      if (plan.benefits.length === 0) issues.push("Add at least one included benefit")
      break
    case "usage":
      break
    case "validity":
      if (plan.validity.durationDays <= 0) issues.push("Validity duration must be greater than 0")
      break
    case "preview":
    case "review":
      WIZARD_STEPS.slice(0, 5).forEach((s) => {
        const result = validateWizardStep(s.id, plan)
        issues.push(...result.issues)
      })
      break
  }

  return { valid: issues.length === 0, issues }
}

export function getPlanAccentColor(id: string) {
  const map: Record<string, string> = {
    basic: "bg-primary/20",
    care: "bg-saffron/20",
    diabetes: "bg-primary/30",
    family: "bg-muted",
    "stress-draft": "bg-muted",
  }
  return map[id] ?? "bg-primary/15"
}

export function duplicatePlan(plan: HealthcarePlan): HealthcarePlan {
  const now = new Date().toISOString().slice(0, 10)
  return {
    ...structuredClone(plan),
    id: `${plan.id}-copy-${Date.now()}`,
    basic: { ...plan.basic, name: `${plan.basic.name} (Copy)` },
    status: "draft",
    activeSubscribers: 0,
    revenueGenerated: 0,
    utilizationRate: 0,
    growthPercent: 0,
    createdAt: now,
    updatedAt: now,
    activity: [{ id: `a-${Date.now()}`, action: "Duplicated from existing plan", at: now, by: "Admin" }],
  }
}
