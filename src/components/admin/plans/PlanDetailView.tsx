import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ChevronLeft, Copy, Pencil, Archive } from "lucide-react"
import type { HealthcarePlan } from "@/types/plan"
import { formatINR, getBenefitCountLabel, getPayablePrice } from "@/lib/plans/plan-utils"
import PatientPlanPreview from "./PatientPlanPreview"
interface PlanDetailViewProps {
  plan: HealthcarePlan
  defaultTab?: string
  onArchive: () => void
  onDuplicate: () => void
}

export default function PlanDetailView({
  plan,
  defaultTab = "overview",
  onArchive,
  onDuplicate,
}: PlanDetailViewProps) {
  const navigate = useNavigate()

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <Button
            variant="ghost"
            size="icon"
            className="shrink-0 mt-0.5"
            onClick={() => navigate("/admin?tab=plans")}
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-xl font-bold">{plan.basic.name}</h2>
              <Badge className="capitalize text-[10px]">{plan.status}</Badge>
              {plan.pricing.offerTag && (
                <Badge variant="outline" className="text-[10px]">
                  {plan.pricing.offerTag}
                </Badge>
              )}
            </div>
            <p className="text-sm text-muted-foreground mt-1">{plan.basic.description}</p>
          </div>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Button
            variant="outline"
            size="sm"
            className="gap-1.5"
            onClick={() => navigate(`/admin/plans/${plan.id}/edit`)}
          >
            <Pencil className="w-3.5 h-3.5" /> Edit
          </Button>
          <Button variant="outline" size="sm" className="gap-1.5" onClick={onDuplicate}>
            <Copy className="w-3.5 h-3.5" /> Duplicate
          </Button>
          {plan.status !== "archived" && (
            <Button
              variant="outline"
              size="sm"
              className="gap-1.5 text-destructive"
              onClick={onArchive}
            >
              <Archive className="w-3.5 h-3.5" /> Archive
            </Button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Active Subscribers", value: String(plan.activeSubscribers) },
          { label: "Revenue", value: formatINR(plan.revenueGenerated) },
          { label: "Utilization", value: `${plan.utilizationRate}%` },
          { label: "Growth", value: `+${plan.growthPercent}%` },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-primary">{s.value}</div>
              <div className="text-xs text-muted-foreground">{s.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue={defaultTab}>
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="analytics">Usage Analytics</TabsTrigger>
          <TabsTrigger value="benefits">Included Benefits</TabsTrigger>
          <TabsTrigger value="rules">Rules</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-4 space-y-4">
          <div className="grid lg:grid-cols-2 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Plan summary</CardTitle>
              </CardHeader>
              <CardContent className="text-sm space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Price</span>
                  <span className="font-semibold">{formatINR(getPayablePrice(plan))}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Specialization</span>
                  <span>{plan.basic.specialization}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Validity</span>
                  <span>{plan.validity.durationLabel}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Benefits</span>
                  <span>{getBenefitCountLabel(plan)}</span>
                </div>
              </CardContent>
            </Card>
            <PatientPlanPreview plan={plan} compact showBookingHint />
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="mt-4 space-y-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Benefit utilization trend</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {plan.benefits.map((b) => (
                <div key={b.id} className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span>{b.label}</span>
                    <span className="text-muted-foreground">
                      {Math.round(plan.utilizationRate * 0.9)}% utilized
                    </span>
                  </div>
                  <Progress value={plan.utilizationRate} className="h-1.5" />
                </div>
              ))}
              {plan.benefits.length === 0 && (
                <p className="text-sm text-muted-foreground">No benefits to track yet.</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="benefits" className="mt-4">
          <Card>
            <CardContent className="p-0 divide-y">
              {plan.benefits.map((b) => (
                <div key={b.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="font-medium text-sm">{b.label}</div>
                    <div className="text-xs text-muted-foreground">
                      {b.sessionLimit} sessions · {b.coveragePercent}% covered ·{" "}
                      {b.specialization}
                    </div>
                  </div>
                  <Badge variant="outline" className="text-[10px] w-fit">
                    {b.includedFree ? "Included free" : "Partial coverage"}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="rules" className="mt-4">
          <Card>
            <CardContent className="p-4 text-sm space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Max per day</span>
                <span>{plan.usageRules.maxPerDay ?? "No limit"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Max per month</span>
                <span>{plan.usageRules.maxPerMonth ?? "No limit"}</span>
              </div>
              <Separator />
              <div className="flex justify-between">
                <span className="text-muted-foreground">Auto-renew</span>
                <span>{plan.validity.autoRenew ? "Enabled" : "Disabled"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Regions</span>
                <span>{plan.validity.regions.join(", ")}</span>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="activity" className="mt-4">
          <Card>
            <CardContent className="p-0 divide-y">
              {plan.activity.length === 0 ? (
                <p className="p-4 text-sm text-muted-foreground">No activity recorded.</p>
              ) : (
                plan.activity.map((a) => (
                  <div key={a.id} className="px-4 py-3 flex justify-between text-sm">
                    <span>{a.action}</span>
                    <span className="text-xs text-muted-foreground">
                      {a.at} · {a.by}
                    </span>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
