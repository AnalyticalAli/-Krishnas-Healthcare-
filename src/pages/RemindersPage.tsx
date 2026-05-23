import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import Navbar from "@/components/Navbar"
import { Plus, Bell, BellOff, CreditCard as Edit2, Trash2, ArrowLeft } from "lucide-react"
import { toast } from "sonner"

interface Reminder {
  id: string
  medicine: string
  dose: string
  times: string[]
  active: boolean
  days: string[]
}

const INITIAL_REMINDERS: Reminder[] = [
  { id: "1", medicine: "Ashwagandha Churna", dose: "1 tsp", times: ["08:00", "20:00"], active: true, days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] },
  { id: "2", medicine: "Triphala Churna", dose: "1 tsp", times: ["21:30"], active: true, days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] },
  { id: "3", medicine: "Guduchi Sattva", dose: "500mg", times: ["08:00", "20:00"], active: false, days: ["Mon", "Tue", "Wed", "Thu", "Fri"] },
]

export default function RemindersPage() {
  const navigate = useNavigate()
  const [reminders, setReminders] = useState<Reminder[]>(INITIAL_REMINDERS)
  const [adding, setAdding] = useState(false)
  const [newMed, setNewMed] = useState("")
  const [newDose, setNewDose] = useState("")
  const [newTime, setNewTime] = useState("08:00")

  const toggleReminder = (id: string) => {
    setReminders(reminders.map((r) => r.id === id ? { ...r, active: !r.active } : r))
    toast.success("Reminder updated")
  }

  const deleteReminder = (id: string) => {
    setReminders(reminders.filter((r) => r.id !== id))
    toast.success("Reminder removed")
  }

  const addReminder = () => {
    if (!newMed.trim()) return
    setReminders([...reminders, {
      id: Date.now().toString(),
      medicine: newMed,
      dose: newDose || "As prescribed",
      times: [newTime],
      active: true,
      days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    }])
    setNewMed("")
    setNewDose("")
    setNewTime("08:00")
    setAdding(false)
    toast.success("Reminder added!")
  }

  const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar variant="app" userName="Arjun M." role="patient" />

      <main className="flex-1 mx-auto max-w-xl w-full px-4 sm:px-6 py-8">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => navigate("/dashboard")} className="text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="flex-1">
            <h1 className="text-xl font-bold">Medicine Reminders</h1>
            <p className="text-muted-foreground text-sm">Stay on track with your Ayurvedic routine</p>
          </div>
          <Button size="sm" onClick={() => setAdding(true)} className="gap-1.5">
            <Plus className="w-3.5 h-3.5" /> Add
          </Button>
        </div>

        {/* Add Form */}
        {adding && (
          <Card className="mb-5 border-primary/30 bg-primary/5">
            <CardContent className="p-5 space-y-4">
              <h3 className="font-semibold text-sm">Add New Reminder</h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2 space-y-1.5">
                  <Label className="text-xs">Medicine Name</Label>
                  <Input placeholder="e.g. Ashwagandha Churna" value={newMed} onChange={(e) => setNewMed(e.target.value)} className="h-9" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">Dose</Label>
                  <Input placeholder="e.g. 1 tsp" value={newDose} onChange={(e) => setNewDose(e.target.value)} className="h-9" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">Time</Label>
                  <Input type="time" value={newTime} onChange={(e) => setNewTime(e.target.value)} className="h-9" />
                </div>
              </div>
              <div className="flex gap-2">
                <Button size="sm" onClick={addReminder} disabled={!newMed.trim()} className="flex-1">Save Reminder</Button>
                <Button size="sm" variant="outline" onClick={() => setAdding(false)}>Cancel</Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Reminder List */}
        <div className="space-y-3">
          {reminders.map((reminder) => (
            <Card key={reminder.id} className={reminder.active ? "" : "opacity-60"}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${reminder.active ? "bg-primary/10" : "bg-muted"}`}>
                      {reminder.active ? <Bell className="w-4 h-4 text-primary" /> : <BellOff className="w-4 h-4 text-muted-foreground" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-sm truncate">{reminder.medicine}</div>
                      <div className="text-xs text-muted-foreground">{reminder.dose}</div>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {reminder.times.map((t) => (
                          <Badge key={t} variant="outline" className="text-[10px] px-2 py-0.5 font-mono">
                            {t.replace(":", ":").slice(0, 5)}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-1 mt-1.5">
                        {DAYS.map((d) => (
                          <span key={d} className={`text-[9px] px-1.5 py-0.5 rounded font-medium ${reminder.days.includes(d) ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"}`}>
                            {d.slice(0, 1)}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <Switch checked={reminder.active} onCheckedChange={() => toggleReminder(reminder.id)} />
                    <div className="flex gap-1">
                      <button className="text-muted-foreground hover:text-foreground transition-colors p-1">
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button className="text-muted-foreground hover:text-destructive transition-colors p-1" onClick={() => deleteReminder(reminder.id)}>
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {reminders.length === 0 && (
          <div className="text-center py-12 space-y-3">
            <Bell className="w-10 h-10 text-muted-foreground mx-auto" />
            <p className="text-muted-foreground text-sm">No reminders set. Add your medicines to stay consistent.</p>
            <Button onClick={() => setAdding(true)} className="gap-2"><Plus className="w-4 h-4" /> Add Reminder</Button>
          </div>
        )}
      </main>
    </div>
  )
}
