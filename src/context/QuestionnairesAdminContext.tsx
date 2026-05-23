import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react"
import { INITIAL_QUESTIONNAIRES } from "@/lib/questionnaires/mock-questionnaires"
import type { LifestyleQuestionnaire, QuestionnaireStatus } from "@/types/questionnaire"
import { createEmptyQuestionnaire } from "@/types/questionnaire"

interface QuestionnairesAdminContextValue {
  questionnaires: LifestyleQuestionnaire[]
  getQuestionnaire: (id: string) => LifestyleQuestionnaire | undefined
  saveQuestionnaire: (q: LifestyleQuestionnaire) => void
  publishQuestionnaire: (id: string) => void
  archiveQuestionnaire: (id: string) => void
  duplicateQuestionnaire: (id: string) => LifestyleQuestionnaire | undefined
  createFromTemplate: (templateId: string) => LifestyleQuestionnaire | undefined
}

const QuestionnairesAdminContext = createContext<QuestionnairesAdminContextValue | null>(null)

export function QuestionnairesAdminProvider({ children }: { children: ReactNode }) {
  const [questionnaires, setQuestionnaires] = useState(INITIAL_QUESTIONNAIRES)

  const getQuestionnaire = useCallback(
    (id: string) => questionnaires.find((q) => q.id === id),
    [questionnaires]
  )

  const saveQuestionnaire = useCallback((q: LifestyleQuestionnaire) => {
    const now = new Date().toISOString().slice(0, 10)
    setQuestionnaires((prev) => {
      const exists = prev.some((x) => x.id === q.id)
      const updated = { ...q, updatedAt: now, version: exists ? q.version : 1 }
      if (exists) return prev.map((x) => (x.id === q.id ? updated : x))
      return [updated, ...prev]
    })
  }, [])

  const publishQuestionnaire = useCallback((id: string) => {
    const now = new Date().toISOString().slice(0, 10)
    setQuestionnaires((prev) =>
      prev.map((q) =>
        q.id === id
          ? { ...q, status: "published" as QuestionnaireStatus, publishedAt: now, updatedAt: now }
          : q
      )
    )
  }, [])

  const archiveQuestionnaire = useCallback((id: string) => {
    setQuestionnaires((prev) =>
      prev.map((q) =>
        q.id === id ? { ...q, status: "archived" as QuestionnaireStatus } : q
      )
    )
  }, [])

  const duplicateQuestionnaire = useCallback(
    (id: string) => {
      const source = questionnaires.find((q) => q.id === id)
      if (!source) return undefined
      const copy: LifestyleQuestionnaire = {
        ...structuredClone(source),
        id: `qnr-${Date.now()}`,
        name: `${source.name} (Copy)`,
        status: "draft",
        isTemplate: false,
        version: 1,
        createdAt: new Date().toISOString().slice(0, 10),
        updatedAt: new Date().toISOString().slice(0, 10),
        analytics: { ...source.analytics, totalResponses: 0, completionRate: 0 },
      }
      setQuestionnaires((prev) => [copy, ...prev])
      return copy
    },
    [questionnaires]
  )

  const createFromTemplate = useCallback(
    (templateId: string) => {
      const tpl = questionnaires.find((q) => q.id === templateId && q.isTemplate)
      if (!tpl) return undefined
      const copy: LifestyleQuestionnaire = {
        ...structuredClone(tpl),
        id: `qnr-${Date.now()}`,
        name: tpl.name.replace(" Template", ""),
        status: "draft",
        isTemplate: false,
        version: 1,
        createdAt: new Date().toISOString().slice(0, 10),
        updatedAt: new Date().toISOString().slice(0, 10),
      }
      setQuestionnaires((prev) => [copy, ...prev])
      return copy
    },
    [questionnaires]
  )

  const value = useMemo(
    () => ({
      questionnaires,
      getQuestionnaire,
      saveQuestionnaire,
      publishQuestionnaire,
      archiveQuestionnaire,
      duplicateQuestionnaire,
      createFromTemplate,
    }),
    [
      questionnaires,
      getQuestionnaire,
      saveQuestionnaire,
      publishQuestionnaire,
      archiveQuestionnaire,
      duplicateQuestionnaire,
      createFromTemplate,
    ]
  )

  return (
    <QuestionnairesAdminContext.Provider value={value}>
      {children}
    </QuestionnairesAdminContext.Provider>
  )
}

export function useQuestionnairesAdmin() {
  const ctx = useContext(QuestionnairesAdminContext)
  if (!ctx) throw new Error("useQuestionnairesAdmin must be used within QuestionnairesAdminProvider")
  return ctx
}

export { createEmptyQuestionnaire }
