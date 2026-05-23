import { useCallback, useEffect, useState } from "react"
import { useNavigate, useSearchParams } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Eye,
  Save,
  Undo2,
  Redo2,
  ChevronLeft,
  Send,
} from "lucide-react"
import { toast } from "sonner"
import { useQuestionnairesAdmin } from "@/context/QuestionnairesAdminContext"
import { createQuestionFromBlock } from "@/lib/questionnaires/question-blocks"
import type {
  LifestyleQuestionnaire,
  QuestionnaireQuestion,
  QuestionType,
} from "@/types/questionnaire"
import { createEmptyQuestionnaire } from "@/types/questionnaire"
import QuestionTypeLibrary from "./QuestionTypeLibrary"
import FormCanvas from "./FormCanvas"
import SettingsPanel from "./SettingsPanel"
import LivePreview from "./LivePreview"

interface QuestionnaireBuilderProps {
  questionnaireId?: string
}

export default function QuestionnaireBuilder({ questionnaireId }: QuestionnaireBuilderProps) {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { getQuestionnaire, saveQuestionnaire, publishQuestionnaire } = useQuestionnairesAdmin()

  const initial = questionnaireId ? getQuestionnaire(questionnaireId) : undefined
  const [questionnaire, setQuestionnaire] = useState<LifestyleQuestionnaire>(
    () => initial ?? createEmptyQuestionnaire()
  )
  const [selectedQuestionId, setSelectedQuestionId] = useState<string | null>(null)
  const [dragQuestionId, setDragQuestionId] = useState<string | null>(null)
  const [dirty, setDirty] = useState(false)
  const [previewOpen, setPreviewOpen] = useState(searchParams.get("preview") === "1")
  const [history, setHistory] = useState<LifestyleQuestionnaire[]>([questionnaire])
  const [historyIndex, setHistoryIndex] = useState(0)

  const pushHistory = useCallback((next: LifestyleQuestionnaire) => {
    setQuestionnaire(next)
    setDirty(true)
    setHistory((h) => {
      const trimmed = h.slice(0, historyIndex + 1)
      return [...trimmed, next].slice(-25)
    })
    setHistoryIndex((i) => Math.min(i + 1, 24))
  }, [historyIndex])

  const undo = () => {
    if (historyIndex <= 0) return
    const next = historyIndex - 1
    setHistoryIndex(next)
    setQuestionnaire(history[next])
    setDirty(true)
  }

  const redo = () => {
    if (historyIndex >= history.length - 1) return
    const next = historyIndex + 1
    setHistoryIndex(next)
    setQuestionnaire(history[next])
    setDirty(true)
  }

  useEffect(() => {
    if (!dirty) return
    const t = setTimeout(() => {
      saveQuestionnaire({ ...questionnaire, status: questionnaire.status === "published" ? "published" : "draft" })
      toast.success("Draft saved", { duration: 1200 })
      setDirty(false)
    }, 2500)
    return () => clearTimeout(t)
  }, [questionnaire, dirty, saveQuestionnaire])

  const selectedQuestion =
    questionnaire.questions.find((q) => q.id === selectedQuestionId) ?? null

  const addBlock = (type: QuestionType, sectionId?: string) => {
    const secId = sectionId ?? questionnaire.sections[0]?.id
    if (!secId) return
    const order = questionnaire.questions.filter((q) => q.sectionId === secId).length
    const q = createQuestionFromBlock(type, secId, order)
    pushHistory({
      ...questionnaire,
      questions: [...questionnaire.questions, q],
    })
    setSelectedQuestionId(q.id)
  }

  const updateQuestion = (q: QuestionnaireQuestion) => {
    pushHistory({
      ...questionnaire,
      questions: questionnaire.questions.map((x) => (x.id === q.id ? q : x)),
    })
  }

  const deleteQuestion = (id: string) => {
    pushHistory({
      ...questionnaire,
      questions: questionnaire.questions.filter((q) => q.id !== id),
      logicRules: questionnaire.logicRules.filter(
        (r) => r.sourceQuestionId !== id && r.targetQuestionId !== id
      ),
    })
    if (selectedQuestionId === id) setSelectedQuestionId(null)
  }

  const duplicateQuestion = (id: string) => {
    const source = questionnaire.questions.find((q) => q.id === id)
    if (!source) return
    const copy = {
      ...structuredClone(source),
      id: `q-${Date.now()}`,
      order: source.order + 1,
    }
    pushHistory({
      ...questionnaire,
      questions: [...questionnaire.questions, copy],
    })
    setSelectedQuestionId(copy.id)
  }

  const reorderQuestions = (fromId: string, toId: string) => {
    const questions = [...questionnaire.questions]
    const fromIdx = questions.findIndex((q) => q.id === fromId)
    const toIdx = questions.findIndex((q) => q.id === toId)
    if (fromIdx < 0 || toIdx < 0) return
    const [moved] = questions.splice(fromIdx, 1)
    questions.splice(toIdx, 0, moved)
    const reordered = questions.map((q, i) => ({ ...q, order: i }))
    pushHistory({ ...questionnaire, questions: reordered })
    setDragQuestionId(null)
  }

  const addSection = () => {
    const sec = {
      id: `sec-${Date.now()}`,
      title: "New Section",
      description: "",
    }
    pushHistory({
      ...questionnaire,
      sections: [...questionnaire.sections, sec],
    })
  }

  const handlePublish = () => {
    if (questionnaire.questions.length === 0) {
      toast.error("Add at least one question before publishing")
      return
    }
    saveQuestionnaire(questionnaire)
    publishQuestionnaire(questionnaire.id)
    toast.success("Assessment published for patients")
    navigate(`/admin/lifestyle/questionnaires/${questionnaire.id}`)
  }

  if (previewOpen) {
    return (
      <LivePreview
        questionnaire={questionnaire}
        onClose={() => setPreviewOpen(false)}
      />
    )
  }

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] min-h-[600px] -m-2">
      <div className="flex items-center gap-2 pb-4 border-b shrink-0 flex-wrap">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate("/admin?tab=lifestyle&sub=questionnaires")}
        >
          <ChevronLeft className="w-4 h-4" />
        </Button>
        <Input
          className="max-w-xs h-9 font-semibold"
          value={questionnaire.name}
          onChange={(e) =>
            pushHistory({ ...questionnaire, name: e.target.value })
          }
        />
        {dirty && (
          <span className="text-[10px] text-saffron-foreground bg-saffron/20 px-2 py-0.5 rounded-full">
            Unsaved
          </span>
        )}
        <div className="flex-1" />
        <Button variant="outline" size="sm" onClick={undo} disabled={historyIndex <= 0}>
          <Undo2 className="w-4 h-4" />
        </Button>
        <Button variant="outline" size="sm" onClick={redo} disabled={historyIndex >= history.length - 1}>
          <Redo2 className="w-4 h-4" />
        </Button>
        <Button variant="outline" size="sm" className="gap-1.5" onClick={() => {
          saveQuestionnaire({ ...questionnaire, status: "draft" })
          setDirty(false)
          toast.success("Draft saved")
        }}>
          <Save className="w-4 h-4" /> Save Draft
        </Button>
        <Button variant="outline" size="sm" className="gap-1.5" onClick={() => setPreviewOpen(true)}>
          <Eye className="w-4 h-4" /> Preview
        </Button>
        <Button size="sm" className="gap-1.5" onClick={handlePublish}>
          <Send className="w-4 h-4" /> Publish
        </Button>
      </div>

      <div className="flex-1 grid grid-cols-12 gap-4 min-h-0 pt-4">
        <aside className="col-span-12 lg:col-span-3 border rounded-xl bg-card p-4 overflow-hidden flex flex-col">
          <QuestionTypeLibrary onAddBlock={(type) => addBlock(type)} />
        </aside>

        <main className="col-span-12 lg:col-span-6 border rounded-xl bg-card p-4 overflow-y-auto">
          <FormCanvas
            questionnaire={questionnaire}
            selectedQuestionId={selectedQuestionId}
            dragQuestionId={dragQuestionId}
            onSelectQuestion={setSelectedQuestionId}
            onSetDragQuestion={setDragQuestionId}
            onReorderQuestions={reorderQuestions}
            onUpdateSection={(section) =>
              pushHistory({
                ...questionnaire,
                sections: questionnaire.sections.map((s) =>
                  s.id === section.id ? section : s
                ),
              })
            }
            onToggleSection={(sectionId) =>
              pushHistory({
                ...questionnaire,
                sections: questionnaire.sections.map((s) =>
                  s.id === sectionId ? { ...s, collapsed: !s.collapsed } : s
                ),
              })
            }
            onAddSection={addSection}
            onDropBlock={(type, sectionId) => addBlock(type, sectionId)}
          />
        </main>

        <aside className="col-span-12 lg:col-span-3 border rounded-xl bg-card p-4 overflow-hidden flex flex-col sticky top-0 lg:max-h-[calc(100vh-12rem)]">
          <SettingsPanel
            questionnaire={questionnaire}
            selectedQuestion={selectedQuestion}
            onUpdateQuestion={(q) => updateQuestion(q)}
            onUpdateQuestionnaire={(q) => pushHistory(q)}
            onDeleteQuestion={deleteQuestion}
            onDuplicateQuestion={duplicateQuestion}
          />
        </aside>
      </div>
    </div>
  )
}
