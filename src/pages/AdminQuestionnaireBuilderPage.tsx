import { useNavigate, useParams } from "react-router-dom"
import AdminLayout from "@/components/admin/AdminLayout"
import QuestionnaireBuilder from "@/components/admin/questionnaires/QuestionnaireBuilder"

export default function AdminQuestionnaireBuilderPage() {
  const navigate = useNavigate()
  const { questionnaireId } = useParams()

  return (
    <AdminLayout
      activeTab="lifestyle"
      onTabChange={(tab) => navigate(`/admin?tab=${tab}`)}
      title="Questionnaire Builder"
      subtitle="Design guided wellness assessments"
    >
      <QuestionnaireBuilder
        questionnaireId={questionnaireId === "new" ? undefined : questionnaireId}
      />
    </AdminLayout>
  )
}
