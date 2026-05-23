import { useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import {
  ListFilter,
  Plus,
  Search,
  Settings,
  Star,
  TrendingUp,
  Users,
} from "lucide-react"
import { usePlansAdmin } from "@/context/PlansAdminContext"
import { formatINR, getPlanAccentColor } from "@/lib/plans/plan-utils"
import PlanTable from "./PlanTable"
import type { PlanStatus } from "@/types/plan"

export default function PlanDashboard() {
  const navigate = useNavigate()
  const { plans, archivePlan, duplicatePlanById } = usePlansAdmin()
  const [search, setSearch] = useState("")
  const [statusTab, setStatusTab] = useState<PlanStatus | "all">("all")
  const [specFilter, setSpecFilter] = useState("all")

  const specializations = useMemo(
    () => [...new Set(plans.map((p) => p.basic.specialization))],
    [plans]
  )

  const filtered = useMemo(() => {
    return plans.filter((p) => {
      const matchSearch =
        !search.trim() ||
        p.basic.name.toLowerCase().includes(search.toLowerCase()) ||
        p.basic.specialization.toLowerCase().includes(search.toLowerCase())
      const matchStatus = statusTab === "all" || p.status === statusTab
      const matchSpec = specFilter === "all" || p.basic.specialization === specFilter
      return matchSearch && matchStatus && matchSpec
    })
  }, [plans, search, statusTab, specFilter])

  const activePlans = plans.filter((p) => p.status === "active")
  const totalRevenue = plans.reduce((s, p) => s + p.revenueGenerated, 0)
  const totalSubs = plans.reduce((s, p) => s + p.activeSubscribers, 0)
  const avgUtilization = activePlans.length
    ? Math.round(activePlans.reduce((s, p) => s + p.utilizationRate, 0) / activePlans.length)
    : 0

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold">Healthcare Plans</h2>
          <p className="text-sm text-muted-foreground">
            Configure benefits, coverage, and patient-facing care packages.
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            className="gap-2"
            onClick={() => navigate("/admin/plans/new")}
          >
            <Settings className="w-4 h-4" /> Configure Plans
          </Button>
          <Button className="gap-2" onClick={() => navigate("/admin/plans/new")}>
            <Plus className="w-4 h-4" /> Create Plan
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <Star className="w-4 h-4 text-primary" />
              <TrendingUp className="w-3 h-3 text-primary" />
            </div>
            <div className="text-2xl font-bold">{activePlans.length}</div>
            <div className="text-xs text-muted-foreground">Active Plans</div>
            <div className="text-[10px] text-primary mt-0.5">
              {plans.filter((p) => p.status === "draft").length} drafts in progress
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <Users className="w-4 h-4 text-primary" />
              <span className="text-[10px] text-primary font-medium">+12% MoM</span>
            </div>
            <div className="text-2xl font-bold">{totalSubs}</div>
            <div className="text-xs text-muted-foreground">Active Subscribers</div>
            <div className="text-[10px] text-muted-foreground mt-0.5">
              Across all published plans
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-primary">{formatINR(totalRevenue)}</div>
            <div className="text-xs text-muted-foreground">Total Plan Revenue</div>
            <div className="text-[10px] text-primary mt-0.5">+18% vs last month</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold">{avgUtilization}%</div>
            <div className="text-xs text-muted-foreground">Avg. Benefit Utilization</div>
            <div className="text-[10px] text-muted-foreground mt-0.5">
              Sessions booked vs included
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {activePlans.slice(0, 4).map((plan) => (
          <Card
            key={plan.id}
            className="cursor-pointer hover:border-primary/30 transition-colors"
            onClick={() => navigate(`/admin/plans/${plan.id}`)}
          >
            <CardContent className="p-4">
              <div className={`w-8 h-8 rounded-lg ${getPlanAccentColor(plan.id)} mb-3`} />
              <div className="font-semibold text-sm mb-1">{plan.basic.name}</div>
              <div className="text-2xl font-bold text-primary">{plan.activeSubscribers}</div>
              <div className="text-xs text-muted-foreground">
                subscribers · {plan.utilizationRate}% utilized
              </div>
              <Separator className="my-2" />
              <div className="text-sm font-semibold">{formatINR(plan.revenueGenerated)}</div>
              <div className="text-xs text-muted-foreground flex justify-between">
                <span>revenue</span>
                {plan.growthPercent > 0 && (
                  <span className="text-primary">+{plan.growthPercent}%</span>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <CardTitle className="text-base">All Plans</CardTitle>
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative flex-1 min-w-[180px]">
                <Search className="w-3.5 h-3.5 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                <Input
                  placeholder="Search plans..."
                  className="pl-8 h-9 text-sm"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <Select value={specFilter} onValueChange={setSpecFilter}>
                <SelectTrigger className="w-40 h-9 text-sm">
                  <SelectValue placeholder="Specialization" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All specializations</SelectItem>
                  {specializations.map((s) => (
                    <SelectItem key={s} value={s}>
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button size="sm" variant="outline" className="gap-1.5 h-9">
                <ListFilter className="w-3.5 h-3.5" /> Filter
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <Tabs
            value={statusTab}
            onValueChange={(v) => setStatusTab(v as PlanStatus | "all")}
          >
            <TabsList className="h-9">
              <TabsTrigger value="all" className="text-xs">
                All
              </TabsTrigger>
              <TabsTrigger value="active" className="text-xs">
                Active
              </TabsTrigger>
              <TabsTrigger value="draft" className="text-xs">
                Draft
              </TabsTrigger>
              <TabsTrigger value="archived" className="text-xs">
                Archived
              </TabsTrigger>
            </TabsList>
          </Tabs>
          <PlanTable
            plans={filtered}
            onArchive={archivePlan}
            onDuplicate={duplicatePlanById}
          />
        </CardContent>
      </Card>
    </div>
  )
}
