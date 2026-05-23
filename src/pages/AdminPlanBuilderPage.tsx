import { useNavigate, useParams } from "react-router-dom"
import AdminLayout from "@/components/admin/AdminLayout"
import PlanBuilderWizard from "@/components/admin/plans/PlanBuilderWizard"

export default function AdminPlanBuilderPage() {
  const { planId } = useParams()
  const navigate = useNavigate()
  const isEdit = Boolean(planId && planId !== "new")

  return (
    <AdminLayout
      activeTab="plans"
      onTabChange={(tab) => {
        navigate(`/admin?tab=${tab}`)
      }}
      title={isEdit ? "Edit Healthcare Plan" : "Create Healthcare Plan"}
      subtitle="Configure benefits, coverage & patient experience"
    >
      <PlanBuilderWizard planId={planId === "new" ? undefined : planId} />
    </AdminLayout>
  )
}
