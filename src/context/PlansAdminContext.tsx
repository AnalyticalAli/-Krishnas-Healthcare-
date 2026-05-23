import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react"
import { INITIAL_PLANS } from "@/lib/plans/mock-plans"
import { duplicatePlan } from "@/lib/plans/plan-utils"
import type { HealthcarePlan, PlanStatus } from "@/types/plan"

interface PlansAdminContextValue {
  plans: HealthcarePlan[]
  getPlan: (id: string) => HealthcarePlan | undefined
  savePlan: (plan: HealthcarePlan) => void
  publishPlan: (id: string) => void
  archivePlan: (id: string) => void
  duplicatePlanById: (id: string) => HealthcarePlan | undefined
  deleteDraft: (id: string) => void
}

const PlansAdminContext = createContext<PlansAdminContextValue | null>(null)

export function PlansAdminProvider({ children }: { children: ReactNode }) {
  const [plans, setPlans] = useState<HealthcarePlan[]>(INITIAL_PLANS)

  const getPlan = useCallback(
    (id: string) => plans.find((p) => p.id === id),
    [plans]
  )

  const savePlan = useCallback((plan: HealthcarePlan) => {
    const now = new Date().toISOString().slice(0, 10)
    setPlans((prev) => {
      const exists = prev.some((p) => p.id === plan.id)
      const updated: HealthcarePlan = {
        ...plan,
        updatedAt: now,
        activity: exists
          ? [
              {
                id: `a-${Date.now()}`,
                action: plan.status === "draft" ? "Draft saved" : "Plan updated",
                at: now,
                by: "Admin",
              },
              ...plan.activity,
            ]
          : plan.activity,
      }
      if (exists) {
        return prev.map((p) => (p.id === plan.id ? updated : p))
      }
      return [{ ...updated, createdAt: now }, ...prev]
    })
  }, [])

  const publishPlan = useCallback((id: string) => {
    setPlans((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              status: "active" as PlanStatus,
              pricing: { ...p.pricing, visibility: "public" },
              validity: { ...p.validity, platformVisibility: "public" },
              updatedAt: new Date().toISOString().slice(0, 10),
              activity: [
                {
                  id: `a-${Date.now()}`,
                  action: "Plan published",
                  at: new Date().toISOString().slice(0, 10),
                  by: "Admin",
                },
                ...p.activity,
              ],
            }
          : p
      )
    )
  }, [])

  const archivePlan = useCallback((id: string) => {
    setPlans((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              status: "archived" as PlanStatus,
              pricing: { ...p.pricing, visibility: "hidden" },
              validity: { ...p.validity, platformVisibility: "hidden" },
              updatedAt: new Date().toISOString().slice(0, 10),
            }
          : p
      )
    )
  }, [])

  const duplicatePlanById = useCallback(
    (id: string) => {
      const source = plans.find((p) => p.id === id)
      if (!source) return undefined
      const copy = duplicatePlan(source)
      setPlans((prev) => [copy, ...prev])
      return copy
    },
    [plans]
  )

  const deleteDraft = useCallback((id: string) => {
    setPlans((prev) => prev.filter((p) => p.id !== id || p.status !== "draft"))
  }, [])

  const value = useMemo(
    () => ({
      plans,
      getPlan,
      savePlan,
      publishPlan,
      archivePlan,
      duplicatePlanById,
      deleteDraft,
    }),
    [plans, getPlan, savePlan, publishPlan, archivePlan, duplicatePlanById, deleteDraft]
  )

  return (
    <PlansAdminContext.Provider value={value}>{children}</PlansAdminContext.Provider>
  )
}

export function usePlansAdmin() {
  const ctx = useContext(PlansAdminContext)
  if (!ctx) {
    throw new Error("usePlansAdmin must be used within PlansAdminProvider")
  }
  return ctx
}
