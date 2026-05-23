import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import Navbar from "@/components/Navbar"
import { Video, Calendar, Clock, User, FileText, Star, ChevronRight, Plus, Check, Settings } from "lucide-react"

const TODAY_CONSULTS = [
  { id: "1", patient: "Arjun M.", age: 34, time: "4:30 PM", type: "Video", concern: "Diabetes", status: "upcoming", profile: true },
  { id: "2", patient: "Meera K.", age: 28, time: "5:00 PM", type: "Video", concern: "PCOS", status: "upcoming", profile: true },
  { id: "3", patient: "Suresh P.", age: 52, time: "5:30 PM", type: "Clinic", concern: "Back Pain", status: "waiting", profile: false },
  { id: "4", patient: "Divya R.", age: 31, time: "6:00 PM", type: "Video", concern: "Hair Fall", status: "upcoming", profile: true },
]

const STATS = [
  { label: "Today", value: "8", sub: "consultations" },
  { label: "This Week", value: "42", sub: "patients" },
  { label: "Rating", value: "4.9★", sub: "842 reviews" },
  { label: "Earnings", value: "₹18,400", sub: "this month" },
]

const AVAILABILITY_SLOTS = ["9:00", "9:30", "10:00", "10:30", "11:00", "11:30", "14:00", "14:30", "15:00", "17:00", "17:30", "18:00", "18:30"]
const BLOCKED = ["10:00", "10:30"]

export default function DoctorPortalPage() {
  const navigate = useNavigate()
  const [available, setAvailable] = useState(true)
  const [blockedSlots, setBlockedSlots] = useState<string[]>(BLOCKED)

  const toggleSlot = (slot: string) => {
    setBlockedSlots(blockedSlots.includes(slot)
      ? blockedSlots.filter((s) => s !== slot)
      : [...blockedSlots, slot]
    )
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar variant="app" userName="Dr. Priya" role="doctor" />

      <main className="flex-1 mx-auto max-w-5xl w-full px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <div>
            <h1 className="text-xl font-bold">Doctor Portal</h1>
            <p className="text-muted-foreground text-sm">Thursday, 23 May 2025</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-card border rounded-full px-3 py-1.5">
              <Label className="text-xs font-medium">Available</Label>
              <Switch checked={available} onCheckedChange={setAvailable} />
              <span className={`text-xs font-medium ${available ? "text-primary" : "text-muted-foreground"}`}>
                {available ? "Online" : "Offline"}
              </span>
            </div>
            <Button size="sm" variant="outline" className="gap-1.5">
              <Settings className="w-3.5 h-3.5" /> Settings
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          {STATS.map((stat) => (
            <Card key={stat.label} className="text-center">
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-primary">{stat.value}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{stat.label}</div>
                <div className="text-[10px] text-muted-foreground">{stat.sub}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <Tabs defaultValue="today">
              <TabsList className="w-full mb-4">
                <TabsTrigger value="today" className="flex-1">Today's Consultations</TabsTrigger>
                <TabsTrigger value="upcoming" className="flex-1">Upcoming</TabsTrigger>
                <TabsTrigger value="history" className="flex-1">History</TabsTrigger>
              </TabsList>

              <TabsContent value="today" className="space-y-3">
                {TODAY_CONSULTS.map((c) => (
                  <Card key={c.id} className={c.status === "waiting" ? "border-saffron/40 bg-saffron/5" : ""}>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <Avatar size="sm">
                          <AvatarFallback className="bg-primary/10 text-primary font-semibold text-xs">
                            {c.patient.slice(0, 2).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-semibold text-sm">{c.patient}</span>
                            <span className="text-xs text-muted-foreground">{c.age} yrs</span>
                            {c.status === "waiting" && <Badge className="bg-saffron/20 text-saffron-foreground border-saffron/30 text-[10px] py-0">Waiting</Badge>}
                            {c.profile && <Badge className="bg-primary/10 text-primary border-primary/20 text-[10px] py-0"><Check className="w-2.5 h-2.5 mr-0.5" /> Profile</Badge>}
                          </div>
                          <div className="flex items-center gap-3 mt-0.5 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {c.time}</span>
                            <span className="flex items-center gap-1">
                              {c.type === "Video" ? <Video className="w-3 h-3" /> : <User className="w-3 h-3" />} {c.type}
                            </span>
                            <span>{c.concern}</span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" className="text-xs gap-1">
                            <User className="w-3 h-3" /> Profile
                          </Button>
                          <Button size="sm" className="text-xs gap-1" onClick={() => navigate("/consultation-room")}>
                            <Video className="w-3 h-3" /> Join
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="upcoming">
                <div className="text-center py-8 text-muted-foreground text-sm">
                  No more scheduled consultations this week.
                </div>
              </TabsContent>

              <TabsContent value="history">
                <div className="space-y-2">
                  {[
                    { patient: "Ramesh K.", date: "22 May", concern: "Diabetes", rating: 5 },
                    { patient: "Priya S.", date: "21 May", concern: "Weight Loss", rating: 5 },
                    { patient: "Anand T.", date: "20 May", concern: "Stress", rating: 4 },
                  ].map((c) => (
                    <div key={c.patient} className="flex items-center gap-3 py-3 border-b last:border-0">
                      <Avatar size="sm">
                        <AvatarFallback className="bg-muted text-muted-foreground text-xs">{c.patient.slice(0, 2)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="text-sm font-medium">{c.patient}</div>
                        <div className="text-xs text-muted-foreground">{c.date} • {c.concern}</div>
                      </div>
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: c.rating }).map((_, i) => <Star key={i} className="w-3 h-3 fill-saffron text-saffron" />)}
                      </div>
                      <Button size="sm" variant="ghost" className="text-xs" onClick={() => navigate("/prescription")}>
                        <FileText className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          <div className="space-y-4">
            {/* Availability */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Today's Schedule</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-xs text-muted-foreground">Click a slot to block/unblock it</p>
                <div className="flex flex-wrap gap-1.5">
                  {AVAILABILITY_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      onClick={() => toggleSlot(slot)}
                      className={`px-2.5 py-1.5 rounded text-xs font-medium border transition-all ${
                        blockedSlots.includes(slot)
                          ? "bg-muted border-transparent text-muted-foreground line-through opacity-50"
                          : "bg-primary/10 border-primary/30 text-primary"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
                <Button size="sm" variant="outline" className="w-full gap-1.5">
                  <Plus className="w-3.5 h-3.5" /> Add Slots
                </Button>
              </CardContent>
            </Card>

            {/* Quick Prescription */}
            <Card>
              <CardContent className="p-4 space-y-3">
                <h3 className="font-semibold text-sm">Quick Actions</h3>
                {[
                  { label: "Write Prescription", icon: FileText, path: "/prescription" },
                  { label: "Patient History", icon: User, path: "/dashboard" },
                  { label: "View Schedule", icon: Calendar, path: "/doctor-portal" },
                ].map((a) => (
                  <button
                    key={a.label}
                    onClick={() => navigate(a.path)}
                    className="w-full flex items-center gap-2.5 p-2.5 rounded-lg hover:bg-muted/50 transition-colors text-sm"
                  >
                    <a.icon className="w-4 h-4 text-primary" />
                    <span>{a.label}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-muted-foreground ml-auto" />
                  </button>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
