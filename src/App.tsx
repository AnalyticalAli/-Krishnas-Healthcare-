import { BrowserRouter, Routes, Route } from "react-router-dom"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/sonner"

import LandingPage from "@/pages/LandingPage"
import LoginPage from "@/pages/LoginPage"
import SignupPage from "@/pages/SignupPage"
import OtpPage from "@/pages/OtpPage"
import ConsultByConcern from "@/pages/ConsultByConcern"
import FindDoctorPage from "@/pages/FindDoctorPage"
import DoctorProfilePage from "@/pages/DoctorProfilePage"
import ConsultationTypePage from "@/pages/ConsultationTypePage"
import SlotBookingPage from "@/pages/SlotBookingPage"
import LifestyleProfilingPage from "@/pages/LifestyleProfilingPage"
import MedicalIntakePage from "@/pages/MedicalIntakePage"
import PlansPage from "@/pages/PlansPage"
import PaymentPage from "@/pages/PaymentPage"
import PaymentSuccessPage from "@/pages/PaymentSuccessPage"
import ConsultationRoomPage from "@/pages/ConsultationRoomPage"
import PrescriptionPage from "@/pages/PrescriptionPage"
import PatientDashboardPage from "@/pages/PatientDashboardPage"
import RemindersPage from "@/pages/RemindersPage"
import DoctorPortalPage from "@/pages/DoctorPortalPage"
import DoctorOnboardingPage from "@/pages/DoctorOnboardingPage"
import AdminDashboardPage from "@/pages/AdminDashboardPage"
import AdminPlanBuilderPage from "@/pages/AdminPlanBuilderPage"
import AdminPlanDetailPage from "@/pages/AdminPlanDetailPage"
import { PlansAdminProvider } from "@/context/PlansAdminContext"
import { QuestionnairesAdminProvider } from "@/context/QuestionnairesAdminContext"
import AdminQuestionnaireBuilderPage from "@/pages/AdminQuestionnaireBuilderPage"
import AdminQuestionnaireDetailPage from "@/pages/AdminQuestionnaireDetailPage"

export default function App() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="krishna-herbal-theme">
      <BrowserRouter>
        <PlansAdminProvider>
        <QuestionnairesAdminProvider>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/otp" element={<OtpPage />} />
          <Route path="/consult" element={<ConsultByConcern />} />
          <Route path="/find-doctor" element={<FindDoctorPage />} />
          <Route path="/doctor/:id" element={<DoctorProfilePage />} />
          <Route path="/consultation-type" element={<ConsultationTypePage />} />
          <Route path="/book-slot" element={<SlotBookingPage />} />
          <Route path="/lifestyle-profile" element={<LifestyleProfilingPage />} />
          <Route path="/medical-intake" element={<MedicalIntakePage />} />
          <Route path="/plans" element={<PlansPage />} />
          <Route path="/payment" element={<PaymentPage />} />
          <Route path="/payment-success" element={<PaymentSuccessPage />} />
          <Route path="/consultation-room" element={<ConsultationRoomPage />} />
          <Route path="/prescription" element={<PrescriptionPage />} />
          <Route path="/dashboard" element={<PatientDashboardPage />} />
          <Route path="/reminders" element={<RemindersPage />} />
          <Route path="/doctor-portal" element={<DoctorPortalPage />} />
          <Route path="/doctor-onboarding" element={<DoctorOnboardingPage />} />
          <Route path="/admin" element={<AdminDashboardPage />} />
          <Route path="/admin/plans/new" element={<AdminPlanBuilderPage />} />
          <Route path="/admin/plans/:planId/edit" element={<AdminPlanBuilderPage />} />
          <Route path="/admin/plans/:planId" element={<AdminPlanDetailPage />} />
          <Route path="/admin/lifestyle/questionnaires/new" element={<AdminQuestionnaireBuilderPage />} />
          <Route
            path="/admin/lifestyle/questionnaires/:questionnaireId/edit"
            element={<AdminQuestionnaireBuilderPage />}
          />
          <Route
            path="/admin/lifestyle/questionnaires/:questionnaireId"
            element={<AdminQuestionnaireDetailPage />}
          />
        </Routes>
        </QuestionnairesAdminProvider>
        </PlansAdminProvider>
      </BrowserRouter>
      <Toaster />
    </ThemeProvider>
  )
}
