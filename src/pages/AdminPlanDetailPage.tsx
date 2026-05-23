import { Navigate, useNavigate, useParams, useSearchParams } from "react-router-dom"
import AdminLayout from "@/components/admin/AdminLayout"
import PlanDetailView from "@/components/admin/plans/PlanDetailView"
import { usePlansAdmin } from "@/context/PlansAdminContext"
import { toast } from "sonner"

export default function AdminPlanDetailPage() {
  const { planId } = useParams()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { getPlan, archivePlan, duplicatePlanById } = usePlansAdmin()
  const plan = planId ? getPlan(planId) : undefined

  if (!plan) {
    return <Navigate to="/admin?tab=plans" replace />
  }

  return (
    <AdminLayout
      activeTab="plans"
      onTabChange={(tab) => {
        navigate(`/admin?tab=${tab}`)
      }}
      title="Plan Details"
      subtitle={plan.basic.name}
    >
      <PlanDetailView
        plan={plan}
        defaultTab={searchParams.get("tab") ?? "overview"}
        onArchive={() => {
          archivePlan(plan.id)
          toast.success("Plan archived")
          navigate("/admin?tab=plans")
        }}
        onDuplicate={() => {
          const copy = duplicatePlanById(plan.id)
          if (copy) {
            toast.success("Plan duplicated")
            navigate(`/admin/plans/${copy.id}/edit`)
          }
        }}
      />
    </AdminLayout>
  )
}
