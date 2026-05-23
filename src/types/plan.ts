export type PlanStatus = "draft" | "active" | "archived"
export type PlanVisibility = "public" | "hidden" | "scheduled"
export type ConsultationMode = "video" | "voice" | "clinic" | "chat"
export type DoctorType = "general" | "specialist" | "senior_specialist"
export type ServiceType =
  | "general_consultation"
  | "specialist_consultation"
  | "dietician"
  | "follow_up"
  | "wellness_review"
  | "lab_discount"

export interface PlanBenefit {
  id: string
  serviceType: ServiceType
  label: string
  consultationMode: ConsultationMode[]
  sessionLimit: number
  coveragePercent: number
  doctorType: DoctorType
  specialization: string
  includedFree: boolean
}

export interface PlanUsageRules {
  maxPerDay: number | null
  maxPerMonth: number | null
  eligibleModes: ConsultationMode[]
  firstTimePatientOnly: boolean
  specialistRestrictions: string
  notes: string
}

export interface PlanValidityAccess {
  durationDays: number
  durationLabel: string
  activationRule: "immediate" | "on_first_booking" | "manual"
  expirationBehavior: "hard_stop" | "grace_period" | "auto_renew"
  autoRenew: boolean
  regions: string[]
  platformVisibility: PlanVisibility
  scheduledAt?: string
}

export interface PlanPricing {
  price: number
  discountPrice: number | null
  offerTag: string
  currency: "INR"
  taxIncluded: boolean
  visibility: PlanVisibility
}

export interface PlanBasicDetails {
  name: string
  description: string
  category: string
  specialization: string
  tags: string[]
  icon: string
}

export interface HealthcarePlan {
  id: string
  basic: PlanBasicDetails
  pricing: PlanPricing
  benefits: PlanBenefit[]
  usageRules: PlanUsageRules
  validity: PlanValidityAccess
  status: PlanStatus
  activeSubscribers: number
  revenueGenerated: number
  utilizationRate: number
  growthPercent: number
  createdAt: string
  updatedAt: string
  activity: { id: string; action: string; at: string; by: string }[]
}

export type PlanWizardStep =
  | "basic"
  | "pricing"
  | "benefits"
  | "usage"
  | "validity"
  | "preview"
  | "review"

export const WIZARD_STEPS: { id: PlanWizardStep; label: string; description: string }[] = [
  { id: "basic", label: "Basic Details", description: "Name, category & positioning" },
  { id: "pricing", label: "Pricing", description: "Plan price & offers" },
  { id: "benefits", label: "Included Benefits", description: "Services & coverage" },
  { id: "usage", label: "Usage Rules", description: "Limits & eligibility" },
  { id: "validity", label: "Validity & Access", description: "Duration & visibility" },
  { id: "preview", label: "Patient Preview", description: "How patients see this" },
  { id: "review", label: "Review & Publish", description: "Confirm & go live" },
]

export function createEmptyPlanDraft(): Omit<HealthcarePlan, "id" | "createdAt" | "updatedAt" | "activity"> {
  return {
    basic: {
      name: "",
      description: "",
      category: "Wellness",
      specialization: "General Ayurveda",
      tags: [],
      icon: "leaf",
    },
    pricing: {
      price: 0,
      discountPrice: null,
      offerTag: "",
      currency: "INR",
      taxIncluded: true,
      visibility: "hidden",
    },
    benefits: [],
    usageRules: {
      maxPerDay: null,
      maxPerMonth: null,
      eligibleModes: ["video", "voice", "clinic"],
      firstTimePatientOnly: false,
      specialistRestrictions: "",
      notes: "",
    },
    validity: {
      durationDays: 30,
      durationLabel: "30 days",
      activationRule: "immediate",
      expirationBehavior: "hard_stop",
      autoRenew: false,
      regions: ["India"],
      platformVisibility: "hidden",
    },
    status: "draft",
    activeSubscribers: 0,
    revenueGenerated: 0,
    utilizationRate: 0,
    growthPercent: 0,
  }
}
