export type QuestionnaireStatus = "draft" | "published" | "scheduled" | "archived"

export type QuestionType =
  | "short_text"
  | "paragraph"
  | "single_choice"
  | "multiple_choice"
  | "dropdown"
  | "scale_slider"
  | "yes_no"
  | "wellness_rating"
  | "multi_select_cards"
  | "date"
  | "numeric"
  | "sleep_quality"
  | "stress_level"
  | "water_intake"
  | "exercise_frequency"
  | "food_habits"
  | "digestion_health"
  | "mental_wellness"

export interface QuestionOption {
  id: string
  label: string
  icon?: string
  score: number
  categoryTag?: string
}

export interface ConditionalRule {
  id: string
  sourceQuestionId: string
  operator: "equals" | "contains" | "not_equals"
  value: string
  action: "show_question" | "hide_question" | "skip_section"
  targetQuestionId?: string
  targetSectionId?: string
}

export interface QuestionnaireSection {
  id: string
  title: string
  description: string
  collapsed?: boolean
}

export interface QuestionnaireQuestion {
  id: string
  sectionId: string
  type: QuestionType
  title: string
  description: string
  helperText: string
  placeholder: string
  required: boolean
  categoryTag: string
  options: QuestionOption[]
  sliderMin?: number
  sliderMax?: number
  order: number
}

export interface ScoreBand {
  id: string
  min: number
  max: number
  label: string
  description: string
}

export interface QuestionnaireScoring {
  maxScore: number
  bands: ScoreBand[]
  categoryWeights: Record<string, number>
}

export interface QuestionnaireAnalytics {
  completionRate: number
  avgScore: number
  totalResponses: number
  dropOffQuestionId?: string
  categoryDistribution: { category: string; percent: number }[]
}

export interface LifestyleQuestionnaire {
  id: string
  name: string
  description: string
  status: QuestionnaireStatus
  isTemplate: boolean
  templateCategory?: string
  sections: QuestionnaireSection[]
  questions: QuestionnaireQuestion[]
  logicRules: ConditionalRule[]
  scoring: QuestionnaireScoring
  analytics: QuestionnaireAnalytics
  version: number
  scheduledAt?: string
  createdAt: string
  updatedAt: string
  publishedAt?: string
}

export type LifestyleSubModule =
  | "questionnaires"
  | "categories"
  | "scoring"
  | "templates"
  | "published"
  | "analytics"

export const LIFESTYLE_SUB_MODULES: { id: LifestyleSubModule; label: string }[] = [
  { id: "questionnaires", label: "Questionnaires" },
  { id: "categories", label: "Categories" },
  { id: "scoring", label: "Scoring Rules" },
  { id: "templates", label: "Templates" },
  { id: "published", label: "Published Forms" },
  { id: "analytics", label: "Analytics" },
]

export const DEFAULT_SCORE_BANDS: ScoreBand[] = [
  { id: "b1", min: 0, max: 30, label: "Needs Attention", description: "Lifestyle patterns may need guided support" },
  { id: "b2", min: 31, max: 60, label: "Moderate Wellness", description: "Balanced habits with room for improvement" },
  { id: "b3", min: 61, max: 100, label: "Healthy Lifestyle", description: "Strong wellness indicators overall" },
]

export function createEmptyQuestionnaire(): LifestyleQuestionnaire {
  const sectionId = `sec-${Date.now()}`
  return {
    id: `qnr-${Date.now()}`,
    name: "Untitled Wellness Assessment",
    description: "A guided lifestyle questionnaire for Ayurvedic consultation prep.",
    status: "draft",
    isTemplate: false,
    sections: [
      {
        id: sectionId,
        title: "Daily Routine",
        description: "Understanding your everyday habits",
      },
    ],
    questions: [],
    logicRules: [],
    scoring: {
      maxScore: 100,
      bands: [...DEFAULT_SCORE_BANDS],
      categoryWeights: {},
    },
    analytics: {
      completionRate: 0,
      avgScore: 0,
      totalResponses: 0,
      categoryDistribution: [],
    },
    version: 1,
    createdAt: new Date().toISOString().slice(0, 10),
    updatedAt: new Date().toISOString().slice(0, 10),
  }
}
