import type { QuestionType, QuestionnaireQuestion } from "@/types/questionnaire"

export interface BlockDefinition {
  type: QuestionType
  label: string
  description: string
  category: "basic" | "choice" | "wellness"
  icon: string
}

export const QUESTION_BLOCKS: BlockDefinition[] = [
  { type: "short_text", label: "Short Text", description: "Single line answer", category: "basic", icon: "T" },
  { type: "paragraph", label: "Paragraph", description: "Long-form response", category: "basic", icon: "¶" },
  { type: "single_choice", label: "Single Choice", description: "Radio options", category: "choice", icon: "○" },
  { type: "multiple_choice", label: "Multiple Choice", description: "Checkboxes", category: "choice", icon: "☑" },
  { type: "dropdown", label: "Dropdown", description: "Select one", category: "choice", icon: "▾" },
  { type: "scale_slider", label: "Scale Slider", description: "Numeric scale", category: "choice", icon: "↔" },
  { type: "yes_no", label: "Yes / No", description: "Binary choice", category: "choice", icon: "✓" },
  { type: "wellness_rating", label: "Wellness Rating", description: "1–5 wellness scale", category: "wellness", icon: "★" },
  { type: "multi_select_cards", label: "Multi-Select Cards", description: "Visual card picks", category: "wellness", icon: "▦" },
  { type: "date", label: "Date Picker", description: "Calendar input", category: "basic", icon: "📅" },
  { type: "numeric", label: "Numeric Input", description: "Numbers only", category: "basic", icon: "#" },
  { type: "sleep_quality", label: "Sleep Quality", description: "Ayurvedic sleep block", category: "wellness", icon: "🌙" },
  { type: "stress_level", label: "Stress Level", description: "Stress assessment", category: "wellness", icon: "🧘" },
  { type: "water_intake", label: "Water Intake", description: "Hydration habits", category: "wellness", icon: "💧" },
  { type: "exercise_frequency", label: "Exercise Frequency", description: "Physical activity", category: "wellness", icon: "🏃" },
  { type: "food_habits", label: "Food Habits", description: "Diet patterns", category: "wellness", icon: "🥗" },
  { type: "digestion_health", label: "Digestion Health", description: "Agni & digestion", category: "wellness", icon: "🔥" },
  { type: "mental_wellness", label: "Mental Wellness", description: "Mind & mood", category: "wellness", icon: "💚" },
]

const PRESET_OPTIONS: Partial<Record<QuestionType, { label: string; icon?: string; score: number }[]>> = {
  sleep_quality: [
    { label: "Less than 5 hrs", icon: "😴", score: 2 },
    { label: "5–6 hrs", icon: "😐", score: 5 },
    { label: "7–8 hrs", icon: "🌙", score: 10 },
    { label: "More than 8 hrs", icon: "💤", score: 8 },
  ],
  stress_level: [
    { label: "Minimal", icon: "😌", score: 10 },
    { label: "Moderate", icon: "😐", score: 6 },
    { label: "High", icon: "😰", score: 3 },
    { label: "Very High", icon: "🔥", score: 0 },
  ],
  water_intake: [
    { label: "Less than 1L", icon: "💧", score: 2 },
    { label: "1–2 litres", icon: "🫗", score: 6 },
    { label: "2–3 litres", icon: "🥤", score: 9 },
    { label: "More than 3L", icon: "🌊", score: 10 },
  ],
  exercise_frequency: [
    { label: "Daily", icon: "🏃", score: 10 },
    { label: "3× per week", icon: "🚶", score: 7 },
    { label: "Rarely", icon: "🪑", score: 2 },
    { label: "Never", icon: "💻", score: 0 },
  ],
  food_habits: [
    { label: "Mostly home cooked", icon: "🥗", score: 10 },
    { label: "Mixed diet", icon: "🍱", score: 6 },
    { label: "Mostly outside food", icon: "🍔", score: 3 },
    { label: "Irregular meals", icon: "⏰", score: 2 },
  ],
  digestion_health: [
    { label: "Regular & smooth", icon: "✅", score: 10 },
    { label: "Occasional bloating", icon: "💨", score: 6 },
    { label: "Frequent acidity", icon: "🔥", score: 3 },
    { label: "Irregular", icon: "⚠️", score: 2 },
  ],
  mental_wellness: [
    { label: "Calm & balanced", icon: "🧘", score: 10 },
    { label: "Mild anxiety", icon: "😟", score: 6 },
    { label: "Often stressed", icon: "😰", score: 3 },
    { label: "Overwhelmed", icon: "🌧️", score: 1 },
  ],
  yes_no: [
    { label: "Yes", score: 10 },
    { label: "No", score: 0 },
  ],
}

const PRESET_TITLES: Partial<Record<QuestionType, string>> = {
  sleep_quality: "How many hours do you sleep each night?",
  stress_level: "How would you rate your stress levels?",
  water_intake: "How much water do you drink daily?",
  exercise_frequency: "How often do you exercise?",
  food_habits: "How would you describe your eating habits?",
  digestion_health: "How is your digestion?",
  mental_wellness: "How is your mental wellness lately?",
}

export function createQuestionFromBlock(
  type: QuestionType,
  sectionId: string,
  order: number
): QuestionnaireQuestion {
  const preset = PRESET_OPTIONS[type]
  const options = preset
    ? preset.map((o, i) => ({
        id: `opt-${Date.now()}-${i}`,
        label: o.label,
        icon: o.icon,
        score: o.score,
      }))
    : type === "single_choice" || type === "multiple_choice" || type === "dropdown"
      ? [
          { id: `opt-${Date.now()}-0`, label: "Option 1", score: 5 },
          { id: `opt-${Date.now()}-1`, label: "Option 2", score: 3 },
        ]
      : []

  return {
    id: `q-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    sectionId,
    type,
    title: PRESET_TITLES[type] ?? "New question",
    description: "Helps us understand your wellness patterns.",
    helperText: "",
    placeholder: "",
    required: true,
    categoryTag: type.includes("_") ? type.split("_")[0] : "general",
    options,
    sliderMin: type === "scale_slider" || type === "wellness_rating" ? 1 : undefined,
    sliderMax: type === "scale_slider" || type === "wellness_rating" ? 10 : undefined,
    order,
  }
}
