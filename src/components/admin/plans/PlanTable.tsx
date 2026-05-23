import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Archive,
  BarChart3,
  Copy,
  Eye,
  MoreHorizontal,
  Pencil,
} from "lucide-react"
import type { HealthcarePlan } from "@/types/plan"
import { formatINR, getBenefitCountLabel, getPayablePrice } from "@/lib/plans/plan-utils"
import { toast } from "sonner"

interface PlanTableProps {
  plans: HealthcarePlan[]
  onArchive: (id: string) => void
  onDuplicate: (id: string) => void
}

export default function PlanTable({ plans, onArchive, onDuplicate }: PlanTableProps) {
  const navigate = useNavigate()

  const statusClass = (status: HealthcarePlan["status"]) => {
    const map = {
      active: "bg-primary/10 text-primary border-primary/20",
      draft: "bg-saffron/20 text-saffron-foreground border-saffron/30",
      archived: "bg-muted text-muted-foreground border-border",
    }
    return map[status]
  }

  if (plans.length === 0) {
    return (
      <Card>
        <CardContent className="p-10 text-center space-y-2">
          <p className="font-medium text-sm">No plans found</p>
          <p className="text-xs text-muted-foreground">
            Adjust filters or create a new healthcare plan.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/30">
                {[
                  "Plan",
                  "Specialization",
                  "Price",
                  "Subscribers",
                  "Benefits",
                  "Validity",
                  "Status",
                  "Revenue",
                  "",
                ].map((h) => (
                  <th
                    key={h || "actions"}
                    className="text-left px-4 py-3 text-xs font-medium text-muted-foreground"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {plans.map((plan) => (
                <tr
                  key={plan.id}
                  className="border-b last:border-0 hover:bg-muted/20 transition-colors"
                >
                  <td className="px-4 py-3">
                    <div className="font-medium text-sm">{plan.basic.name}</div>
                    <div className="text-[10px] text-muted-foreground">{plan.basic.category}</div>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground text-xs max-w-[140px]">
                    {plan.basic.specialization}
                  </td>
                  <td className="px-4 py-3 font-semibold">{formatINR(getPayablePrice(plan))}</td>
                  <td className="px-4 py-3">{plan.activeSubscribers}</td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">
                    {getBenefitCountLabel(plan)}
                  </td>
                  <td className="px-4 py-3 text-xs">{plan.validity.durationLabel}</td>
                  <td className="px-4 py-3">
                    <Badge className={`${statusClass(plan.status)} text-[10px] capitalize`}>
                      {plan.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 font-medium text-xs">
                    {formatINR(plan.revenueGenerated)}
                  </td>
                  <td className="px-4 py-3">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48">
                        <DropdownMenuItem
                          onClick={() => navigate(`/admin/plans/${plan.id}`)}
                        >
                          <Eye className="w-3.5 h-3.5 mr-2" /> View details
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => navigate(`/admin/plans/${plan.id}/edit`)}
                        >
                          <Pencil className="w-3.5 h-3.5 mr-2" /> Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => {
                            onDuplicate(plan.id)
                            toast.success("Plan duplicated as draft")
                          }}
                        >
                          <Copy className="w-3.5 h-3.5 mr-2" /> Duplicate
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() =>
                            navigate(`/admin/plans/${plan.id}/edit?step=preview`)
                          }
                        >
                          <Eye className="w-3.5 h-3.5 mr-2" /> Patient preview
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => navigate(`/admin/plans/${plan.id}?tab=analytics`)}
                        >
                          <BarChart3 className="w-3.5 h-3.5 mr-2" /> Analytics
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        {plan.status !== "archived" && (
                          <DropdownMenuItem
                            className="text-destructive"
                            onClick={() => {
                              onArchive(plan.id)
                              toast.success("Plan archived")
                            }}
                          >
                            <Archive className="w-3.5 h-3.5 mr-2" /> Archive
                          </DropdownMenuItem>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
