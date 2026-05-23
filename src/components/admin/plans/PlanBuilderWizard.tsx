import { useCallback, useEffect, useMemo, useState } from "react"
import { useNavigate, useSearchParams } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { ChevronLeft, ChevronRight, Plus, Save } from "lucide-react"
import { toast } from "sonner"
import { usePlansAdmin } from "@/context/PlansAdminContext"
import BenefitCard from "./BenefitCard"
import PatientPlanPreview from "./PatientPlanPreview"
import type { HealthcarePlan, PlanBenefit, PlanWizardStep } from "@/types/plan"
import { WIZARD_STEPS, createEmptyPlanDraft } from "@/types/plan"
import { formatINR, getPayablePrice, validateWizardStep } from "@/lib/plans/plan-utils"

interface PlanBuilderWizardProps {
  planId?: string
}

export default function PlanBuilderWizard({ planId }: PlanBuilderWizardProps) {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { getPlan, savePlan, publishPlan } = usePlansAdmin()
  const resolvedId = planId === "new" ? undefined : planId
  const initial = resolvedId ? getPlan(resolvedId) : undefined

  const [plan, setPlan] = useState<HealthcarePlan>(() => {
    if (initial) return structuredClone(initial)
    const draft = createEmptyPlanDraft()
    return {
      ...draft,
      id: `plan-${Date.now()}`,
      createdAt: new Date().toISOString().slice(0, 10),
      updatedAt: new Date().toISOString().slice(0, 10),
      activity: [],
    }
  })

  const stepParam = searchParams.get("step") as PlanWizardStep | null
  const [step, setStep] = useState<PlanWizardStep>(
    stepParam && WIZARD_STEPS.some((s) => s.id === stepParam) ? stepParam : "basic"
  )
  const [dirty, setDirty] = useState(false)
  const [showLeaveDialog, setShowLeaveDialog] = useState(false)
  const [pendingNav, setPendingNav] = useState<string | null>(null)

  const stepIndex = WIZARD_STEPS.findIndex((s) => s.id === step)
  const validation = validateWizardStep(step, plan)

  const updatePlan = useCallback((patch: Partial<HealthcarePlan>) => {
    setPlan((p) => ({ ...p, ...patch }))
    setDirty(true)
  }, [])

  useEffect(() => {
    if (!dirty) return
    const t = setTimeout(() => {
      savePlan({ ...plan, status: plan.status === "active" ? "active" : "draft" })
      toast.success("Draft saved", { duration: 1500 })
      setDirty(false)
    }, 2000)
    return () => clearTimeout(t)
  }, [plan, dirty, savePlan])

  useEffect(() => {
    const handler = (e: BeforeUnloadEvent) => {
      if (dirty) {
        e.preventDefault()
        e.returnValue = ""
      }
    }
    window.addEventListener("beforeunload", handler)
    return () => window.removeEventListener("beforeunload", handler)
  }, [dirty])

  const goTo = (next: PlanWizardStep) => setStep(next)

  const addBenefit = () => {
    const benefit: PlanBenefit = {
      id: `benefit-${Date.now()}`,
      serviceType: "general_consultation",
      label: "General Consultation",
      consultationMode: ["video"],
      sessionLimit: 1,
      coveragePercent: 100,
      doctorType: "general",
      specialization: plan.basic.specialization,
      includedFree: true,
    }
    updatePlan({ benefits: [...plan.benefits, benefit] })
  }

  const handleSaveDraft = () => {
    savePlan({ ...plan, status: "draft" })
    setDirty(false)
    toast.success("Draft saved successfully")
  }

  const handlePublish = () => {
    const review = validateWizardStep("review", plan)
    if (!review.valid) {
      toast.error("Complete required configuration before publishing")
      return
    }
    savePlan(plan)
    publishPlan(plan.id)
    toast.success(`${plan.basic.name} is now live for patients`)
    navigate(`/admin/plans/${plan.id}`)
  }

  const tryNavigate = (path: string) => {
    if (dirty) {
      setPendingNav(path)
      setShowLeaveDialog(true)
      return
    }
    navigate(path)
  }

  const stepContent = useMemo(() => {
    switch (step) {
      case "basic":
        return (
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label>Plan Name *</Label>
                <Input
                  value={plan.basic.name}
                  onChange={(e) =>
                    updatePlan({ basic: { ...plan.basic, name: e.target.value.slice(0, 60) } })
                  }
                  placeholder="e.g. Diabetes Care Plan"
                />
                <p className="text-[10px] text-muted-foreground">{plan.basic.name.length}/60</p>
              </div>
              <div className="space-y-1.5">
                <Label>Description *</Label>
                <Textarea
                  rows={4}
                  value={plan.basic.description}
                  onChange={(e) =>
                    updatePlan({
                      basic: { ...plan.basic, description: e.target.value.slice(0, 280) },
                    })
                  }
                  placeholder="Describe outcomes and who this plan is for..."
                />
                <p className="text-[10px] text-muted-foreground">
                  {plan.basic.description.length}/280 · Shown on patient plan card
                </p>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label>Category</Label>
                  <Select
                    value={plan.basic.category}
                    onValueChange={(v) => updatePlan({ basic: { ...plan.basic, category: v } })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {["Wellness", "Chronic Care", "Family", "Mental Wellness"].map((c) => (
                        <SelectItem key={c} value={c}>
                          {c}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label>Specialization</Label>
                  <Input
                    value={plan.basic.specialization}
                    onChange={(e) =>
                      updatePlan({ basic: { ...plan.basic, specialization: e.target.value } })
                    }
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label>Tags (comma separated)</Label>
                <Input
                  value={plan.basic.tags.join(", ")}
                  onChange={(e) =>
                    updatePlan({
                      basic: {
                        ...plan.basic,
                        tags: e.target.value
                          .split(",")
                          .map((t) => t.trim())
                          .filter(Boolean),
                      },
                    })
                  }
                  placeholder="diabetes, chronic-care"
                />
              </div>
            </div>
            <Card className="border-dashed">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Live preview</CardTitle>
              </CardHeader>
              <CardContent>
                <PatientPlanPreview plan={plan} compact showBookingHint={false} />
              </CardContent>
            </Card>
          </div>
        )

      case "pricing":
        return (
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label>Plan Price (₹) *</Label>
                  <Input
                    type="number"
                    value={plan.pricing.price || ""}
                    onChange={(e) =>
                      updatePlan({
                        pricing: { ...plan.pricing, price: Number(e.target.value) || 0 },
                      })
                    }
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Discount Price (₹)</Label>
                  <Input
                    type="number"
                    value={plan.pricing.discountPrice ?? ""}
                    onChange={(e) =>
                      updatePlan({
                        pricing: {
                          ...plan.pricing,
                          discountPrice: e.target.value ? Number(e.target.value) : null,
                        },
                      })
                    }
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label>Offer Tag</Label>
                <Input
                  value={plan.pricing.offerTag}
                  onChange={(e) =>
                    updatePlan({ pricing: { ...plan.pricing, offerTag: e.target.value } })
                  }
                  placeholder="Most Popular, Specialised..."
                />
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg border">
                <div>
                  <div className="text-sm font-medium">Tax included in price</div>
                  <div className="text-xs text-muted-foreground">GST shown as included</div>
                </div>
                <Switch
                  checked={plan.pricing.taxIncluded}
                  onCheckedChange={(c) =>
                    updatePlan({ pricing: { ...plan.pricing, taxIncluded: c } })
                  }
                />
              </div>
            </div>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Pricing preview</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-3xl font-bold text-primary">{formatINR(getPayablePrice(plan))}</div>
                {plan.pricing.discountPrice && (
                  <p className="text-sm text-muted-foreground line-through">
                    {formatINR(plan.pricing.price)}
                  </p>
                )}
                <Separator />
                <p className="text-xs text-muted-foreground">
                  Patient pays {formatINR(getPayablePrice(plan))} for {plan.validity.durationLabel}
                </p>
              </CardContent>
            </Card>
          </div>
        )

      case "benefits":
        return (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Define included healthcare benefits. Patients see sessions and coverage — not internal
              allocation logic.
            </p>
            {plan.benefits.map((b) => (
              <BenefitCard
                key={b.id}
                benefit={b}
                onChange={(updated) =>
                  updatePlan({
                    benefits: plan.benefits.map((x) => (x.id === updated.id ? updated : x)),
                  })
                }
                onRemove={() =>
                  updatePlan({ benefits: plan.benefits.filter((x) => x.id !== b.id) })
                }
              />
            ))}
            <Button type="button" variant="outline" className="gap-2 w-full border-dashed" onClick={addBenefit}>
              <Plus className="w-4 h-4" /> Add Benefit
            </Button>
          </div>
        )

      case "usage":
        return (
          <div className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label>Max usage per day</Label>
                <Input
                  type="number"
                  placeholder="No limit"
                  value={plan.usageRules.maxPerDay ?? ""}
                  onChange={(e) =>
                    updatePlan({
                      usageRules: {
                        ...plan.usageRules,
                        maxPerDay: e.target.value ? Number(e.target.value) : null,
                      },
                    })
                  }
                />
              </div>
              <div className="space-y-1.5">
                <Label>Max usage per month</Label>
                <Input
                  type="number"
                  placeholder="No limit"
                  value={plan.usageRules.maxPerMonth ?? ""}
                  onChange={(e) =>
                    updatePlan({
                      usageRules: {
                        ...plan.usageRules,
                        maxPerMonth: e.target.value ? Number(e.target.value) : null,
                      },
                    })
                  }
                />
              </div>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg border">
              <div>
                <div className="text-sm font-medium">First-time patients only</div>
                <div className="text-xs text-muted-foreground">Restrict to new enrolments</div>
              </div>
              <Switch
                checked={plan.usageRules.firstTimePatientOnly}
                onCheckedChange={(c) =>
                  updatePlan({ usageRules: { ...plan.usageRules, firstTimePatientOnly: c } })
                }
              />
            </div>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Advanced coverage rules</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-1.5">
                  <Label className="text-xs">Specialist restrictions</Label>
                  <Input
                    value={plan.usageRules.specialistRestrictions}
                    onChange={(e) =>
                      updatePlan({
                        usageRules: {
                          ...plan.usageRules,
                          specialistRestrictions: e.target.value,
                        },
                      })
                    }
                    placeholder="Optional eligibility notes"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">Internal notes</Label>
                  <Textarea
                    rows={2}
                    value={plan.usageRules.notes}
                    onChange={(e) =>
                      updatePlan({ usageRules: { ...plan.usageRules, notes: e.target.value } })
                    }
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        )

      case "validity":
        return (
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label>Validity (days)</Label>
                  <Input
                    type="number"
                    value={plan.validity.durationDays}
                    onChange={(e) => {
                      const days = Number(e.target.value) || 30
                      updatePlan({
                        validity: {
                          ...plan.validity,
                          durationDays: days,
                          durationLabel:
                            days >= 365
                              ? "12 months"
                              : days >= 30
                                ? `${Math.round(days / 30)} months`
                                : `${days} days`,
                        },
                      })
                    }}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Activation</Label>
                  <Select
                    value={plan.validity.activationRule}
                    onValueChange={(v) =>
                      updatePlan({
                        validity: {
                          ...plan.validity,
                          activationRule: v as typeof plan.validity.activationRule,
                        },
                      })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="immediate">Immediate on purchase</SelectItem>
                      <SelectItem value="on_first_booking">On first booking</SelectItem>
                      <SelectItem value="manual">Manual activation</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg border">
                <div>
                  <div className="text-sm font-medium">Auto-renew</div>
                  <div className="text-xs text-muted-foreground">Renew before expiration</div>
                </div>
                <Switch
                  checked={plan.validity.autoRenew}
                  onCheckedChange={(c) =>
                    updatePlan({ validity: { ...plan.validity, autoRenew: c } })
                  }
                />
              </div>
              <div className="space-y-1.5">
                <Label>Region availability</Label>
                <Input
                  value={plan.validity.regions.join(", ")}
                  onChange={(e) =>
                    updatePlan({
                      validity: {
                        ...plan.validity,
                        regions: e.target.value
                          .split(",")
                          .map((r) => r.trim())
                          .filter(Boolean),
                      },
                    })
                  }
                />
              </div>
            </div>
            <Card className="bg-muted/30">
              <CardContent className="p-4 space-y-2 text-sm">
                <p className="font-medium">Expiration preview</p>
                <p className="text-muted-foreground text-xs">
                  Plan active for <strong>{plan.validity.durationLabel}</strong> from activation.
                  {plan.validity.autoRenew
                    ? " Will attempt auto-renewal before expiry."
                    : " Patient notified 7 days before expiry."}
                </p>
              </CardContent>
            </Card>
          </div>
        )

      case "preview":
        return (
          <div className="grid lg:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-sm mb-1">How patients will see this plan</h3>
              <p className="text-xs text-muted-foreground mb-4">
                Review the patient-facing card and booking eligibility before publishing.
              </p>
              <PatientPlanPreview plan={plan} />
            </div>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Eligibility messaging</CardTitle>
              </CardHeader>
              <CardContent className="text-xs space-y-2 text-muted-foreground">
                <p>✓ Benefits listed as included sessions</p>
                <p>✓ Remaining sessions shown at booking</p>
                <p>✓ Specialization-matched doctors only</p>
                <p className="text-destructive/80">✗ Bucket logic never shown to patients</p>
              </CardContent>
            </Card>
          </div>
        )

      case "review":
        return (
          <div className="space-y-4">
            {!validation.valid && (
              <Card className="border-destructive/30 bg-destructive/5">
                <CardContent className="p-4 text-sm text-destructive">
                  Complete required fields: {validateWizardStep("review", plan).issues.join(", ")}
                </CardContent>
              </Card>
            )}
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { label: "Plan", value: plan.basic.name },
                { label: "Price", value: formatINR(getPayablePrice(plan)) },
                { label: "Benefits", value: `${plan.benefits.length} configured` },
                { label: "Validity", value: plan.validity.durationLabel },
                { label: "Status", value: plan.status },
                { label: "Visibility", value: plan.validity.platformVisibility },
              ].map((row) => (
                <div key={row.label} className="p-3 rounded-lg border bg-card">
                  <div className="text-[10px] text-muted-foreground uppercase tracking-wide">
                    {row.label}
                  </div>
                  <div className="font-medium text-sm mt-0.5 capitalize">{row.value}</div>
                </div>
              ))}
            </div>
            <PatientPlanPreview plan={plan} compact />
          </div>
        )

      default:
        return null
    }
  }, [step, plan, updatePlan, validation.valid])

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" className="gap-1" onClick={() => tryNavigate("/admin?tab=plans")}>
          <ChevronLeft className="w-4 h-4" /> Back to Plans
        </Button>
        {dirty && (
          <Badge variant="outline" className="text-[10px]">
            Unsaved changes
          </Badge>
        )}
      </div>

      <div className="grid lg:grid-cols-[240px_1fr] gap-6">
        <nav className="space-y-1 lg:sticky lg:top-24 lg:self-start">
          {WIZARD_STEPS.map((s, i) => {
            const v = validateWizardStep(s.id, plan)
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => goTo(s.id)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition-colors ${
                  step === s.id
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-muted text-muted-foreground"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono opacity-70">{i + 1}</span>
                  <span className="font-medium">{s.label}</span>
                  {v.valid && step !== s.id && (
                    <span className="ml-auto text-[10px] opacity-70">✓</span>
                  )}
                </div>
                <p
                  className={`text-[10px] mt-0.5 pl-5 ${
                    step === s.id ? "text-primary-foreground/80" : "text-muted-foreground"
                  }`}
                >
                  {s.description}
                </p>
              </button>
            )
          })}
        </nav>

        <div className="space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">
                {WIZARD_STEPS[stepIndex]?.label}
              </CardTitle>
            </CardHeader>
            <CardContent>{stepContent}</CardContent>
          </Card>

          <div className="sticky bottom-0 bg-muted/30 backdrop-blur border rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
            <Button
              variant="outline"
              size="sm"
              className="gap-1.5"
              disabled={stepIndex === 0}
              onClick={() => goTo(WIZARD_STEPS[stepIndex - 1].id)}
            >
              <ChevronLeft className="w-4 h-4" /> Previous
            </Button>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="gap-1.5" onClick={handleSaveDraft}>
                <Save className="w-4 h-4" /> Save Draft
              </Button>
              {step === "review" ? (
                <>
                  <Button variant="outline" size="sm" onClick={handleSaveDraft}>
                    Schedule
                  </Button>
                  <Button size="sm" onClick={handlePublish}>
                    Publish Plan
                  </Button>
                </>
              ) : (
                <Button
                  size="sm"
                  className="gap-1.5"
                  onClick={() => {
                    if (!validation.valid) {
                      toast.error(validation.issues[0] ?? "Complete this step")
                      return
                    }
                    goTo(WIZARD_STEPS[stepIndex + 1].id)
                  }}
                >
                  Next <ChevronRight className="w-4 h-4" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      <AlertDialog open={showLeaveDialog} onOpenChange={setShowLeaveDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Unsaved changes</AlertDialogTitle>
            <AlertDialogDescription>
              You have unsaved plan configuration. Leave without saving?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Stay</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                setDirty(false)
                if (pendingNav) navigate(pendingNav)
              }}
            >
              Leave
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
