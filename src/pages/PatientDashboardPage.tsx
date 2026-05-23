import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import Navbar from "@/components/Navbar"
import { Video, Calendar, Clock, Star, Bell, FileText, Heart, Leaf, Plus, ChevronRight } from "lucide-react"

const UPCOMING = [
  { doctor: "Dr. Priya Sharma", spec: "Ayurvedic Physician", date: "Today", time: "4:30 PM", type: "Video", status: "upcoming" },
]

const PAST = [
  { doctor: "Dr. Ananya Iyer", spec: "Lifestyle & Wellness", date: "15 May 2025", type: "Video", rating: 5 },
  { doctor: "Dr. Rajan Nair", spec: "Panchakarma Expert", date: "2 May 2025", type: "Clinic", rating: 5 },
]

const ACTIVE_PLANS = [
  { name: "Diabetes Care Plan", consultations: 4, used: 2, validity: "Sep 2025", color: "text-primary" },
]

const QUICK_ACTIONS = [
  { label: "Book Consult", icon: Video, path: "/consultation-type", color: "bg-primary/10 text-primary" },
  { label: "Prescriptions", icon: FileText, path: "/prescription", color: "bg-saffron/20 text-saffron-foreground" },
  { label: "Reminders", icon: Bell, path: "/reminders", color: "bg-secondary text-foreground" },
  { label: "My Plans", icon: Leaf, path: "/plans", color: "bg-primary/5 text-primary" },
]

export default function PatientDashboardPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar variant="app" userName="Arjun M." role="patient" />

      <main className="flex-1 mx-auto max-w-5xl w-full px-4 sm:px-6 lg:px-8 py-8">
        {/* Greeting */}
        <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <div>
            <h1 className="text-2xl font-bold">Good morning, Arjun 🌿</h1>
            <p className="text-muted-foreground text-sm">You have 1 consultation today.</p>
          </div>
          <Button onClick={() => navigate("/consultation-type")} className="gap-2">
            <Plus className="w-4 h-4" /> Book Consultation
          </Button>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          {QUICK_ACTIONS.map((action) => (
            <button
              key={action.label}
              onClick={() => navigate(action.path)}
              className="flex flex-col items-center gap-2 p-4 rounded-xl bg-card border hover:shadow-sm hover:border-primary/30 transition-all group"
            >
              <div className={`w-10 h-10 rounded-lg ${action.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                <action.icon className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium">{action.label}</span>
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-5">
            {/* Upcoming */}
            <Card>
              <CardHeader className="pb-2 flex flex-row items-center justify-between">
                <CardTitle className="text-base">Upcoming Consultations</CardTitle>
                <Button variant="ghost" size="sm" className="text-xs gap-1 text-muted-foreground" onClick={() => navigate("/consult")}>
                  View all <ChevronRight className="w-3 h-3" />
                </Button>
              </CardHeader>
              <CardContent className="space-y-3">
                {UPCOMING.map((appt) => (
                  <div key={appt.doctor} className="flex items-center gap-4 p-3.5 bg-primary/5 rounded-xl border border-primary/20">
                    <Avatar size="sm">
                      <AvatarFallback className="bg-primary/20 text-primary font-semibold text-xs">
                        {appt.doctor.split(" ").map((n) => n[0]).join("").slice(1, 3)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm">{appt.doctor}</div>
                      <div className="text-xs text-muted-foreground">{appt.spec}</div>
                      <div className="flex items-center gap-3 mt-1 text-xs">
                        <span className="flex items-center gap-1 text-primary"><Calendar className="w-3 h-3" /> {appt.date}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {appt.time}</span>
                        <span className="flex items-center gap-1"><Video className="w-3 h-3" /> {appt.type}</span>
                      </div>
                    </div>
                    <Button size="sm" onClick={() => navigate("/consultation-room")}>
                      Join
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Past Consultations */}
            <Card>
              <CardHeader className="pb-2 flex flex-row items-center justify-between">
                <CardTitle className="text-base">Past Consultations</CardTitle>
                <Button variant="ghost" size="sm" className="text-xs gap-1 text-muted-foreground">
                  View all <ChevronRight className="w-3 h-3" />
                </Button>
              </CardHeader>
              <CardContent>
                <div className="divide-y">
                  {PAST.map((c) => (
                    <div key={`${c.doctor}-${c.date}`} className="py-3 flex items-center gap-3">
                      <Avatar size="sm">
                        <AvatarFallback className="bg-muted text-muted-foreground text-xs font-semibold">
                          {c.doctor.split(" ").map((n) => n[0]).join("").slice(1, 3)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="text-sm font-medium">{c.doctor}</div>
                        <div className="text-xs text-muted-foreground">{c.date} • {c.type}</div>
                      </div>
                      <div className="flex items-center gap-1">
                        {Array.from({ length: c.rating }).map((_, i) => <Star key={i} className="w-3 h-3 fill-saffron text-saffron" />)}
                      </div>
                      <Button size="sm" variant="ghost" className="text-xs" onClick={() => navigate("/prescription")}>
                        Rx
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4">
            {/* Wellness Score */}
            <Card>
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-sm">Wellness Score</h3>
                  <button onClick={() => navigate("/lifestyle-profile")} className="text-xs text-primary hover:underline">Update</button>
                </div>
                <div className="text-center mb-3">
                  <div className="text-4xl font-bold text-primary">72</div>
                  <div className="text-xs text-muted-foreground">out of 100</div>
                </div>
                <Progress value={72} className="h-2 mb-3" />
                <div className="space-y-2 text-xs">
                  {[
                    { label: "Sleep", score: 65 },
                    { label: "Digestion", score: 80 },
                    { label: "Stress", score: 55 },
                    { label: "Activity", score: 88 },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-2">
                      <span className="w-16 text-muted-foreground">{item.label}</span>
                      <Progress value={item.score} className="h-1 flex-1" />
                      <span className="w-8 text-right font-medium">{item.score}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Active Plans */}
            <Card>
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-sm">Active Plans</h3>
                  <button onClick={() => navigate("/plans")} className="text-xs text-primary hover:underline">Explore</button>
                </div>
                {ACTIVE_PLANS.map((plan) => (
                  <div key={plan.name} className="space-y-2">
                    <div className="font-medium text-sm">{plan.name}</div>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{plan.used} of {plan.consultations} used</span>
                      <span>Valid till {plan.validity}</span>
                    </div>
                    <Progress value={(plan.used / plan.consultations) * 100} className="h-1.5" />
                    <Button size="sm" variant="outline" className="w-full gap-1.5 text-xs" onClick={() => navigate("/consultation-type")}>
                      <Heart className="w-3 h-3" /> Use Consultation
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Medicine Reminders */}
            <Card>
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-sm">Today's Reminders</h3>
                  <button onClick={() => navigate("/reminders")} className="text-xs text-primary hover:underline">Manage</button>
                </div>
                <div className="space-y-2">
                  {[
                    { med: "Ashwagandha Churna", time: "8:00 AM", done: true },
                    { med: "Triphala Churna", time: "9:30 PM", done: false },
                    { med: "Guduchi Sattva", time: "8:00 PM", done: false },
                  ].map((r) => (
                    <div key={`${r.med}-${r.time}`} className={`flex items-center gap-2.5 p-2.5 rounded-lg ${r.done ? "opacity-50" : "bg-muted/40"}`}>
                      <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${r.done ? "bg-primary border-primary" : "border-border"}`}>
                        {r.done && <span className="text-primary-foreground text-[8px]">✓</span>}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-medium truncate">{r.med}</div>
                      </div>
                      <span className="text-[10px] text-muted-foreground shrink-0">{r.time}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
