import { useEffect, useState } from "react"
import { useNavigate, useSearchParams } from "react-router-dom"
import AdminLayout, { type AdminTab } from "@/components/admin/AdminLayout"
import PlanDashboard from "@/components/admin/plans/PlanDashboard"
import LifestyleHub from "@/components/admin/questionnaires/LifestyleHub"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { Users, UserCheck, TrendingUp, IndianRupee, Search, CircleCheck as CheckCircle, Circle as XCircle, Clock, ChevronRight, Download, CircleAlert as AlertCircle, Star, Calendar, ListFilter as Filter, Eye, Trash2 } from "lucide-react"
import { toast } from "sonner"

const STATS = [
  { label: "Total Doctors", value: "124", change: "+8 this month", icon: UserCheck, color: "text-primary" },
  { label: "Active Patients", value: "4,821", change: "+312 this week", icon: Users, color: "text-primary" },
  { label: "Consultations Today", value: "189", change: "↑ 12% vs yesterday", icon: Calendar, color: "text-primary" },
  { label: "Revenue (MTD)", value: "₹8.4L", change: "+18% vs last month", icon: IndianRupee, color: "text-primary" },
]

const PENDING_DOCTORS = [
  { id: "1", name: "Dr. Kavya Nair", degree: "BAMS, MD", spec: "Panchakarma", city: "Kochi", applied: "Today", docs: 4, status: "pending" },
  { id: "2", name: "Dr. Rohit Patel", degree: "BAMS", spec: "General Ayurveda", city: "Ahmedabad", applied: "Yesterday", docs: 3, status: "pending" },
  { id: "3", name: "Dr. Ananya Rao", degree: "BAMS, PG Diploma", spec: "Streeroga", city: "Hyderabad", applied: "2 days ago", docs: 4, status: "review" },
]

const ALL_DOCTORS = [
  { id: "d1", name: "Dr. Priya Sharma", spec: "Ayurvedic Physician", city: "Bengaluru", patients: 842, rating: 4.9, revenue: "₹41,200", status: "active" },
  { id: "d2", name: "Dr. Ananya Iyer", spec: "Lifestyle & Wellness", city: "Chennai", patients: 621, rating: 4.8, revenue: "₹28,400", status: "active" },
  { id: "d3", name: "Dr. Rajan Nair", spec: "Panchakarma Expert", city: "Kochi", patients: 507, rating: 4.7, revenue: "₹22,100", status: "active" },
  { id: "d4", name: "Dr. Meena Gupta", spec: "Kaumarabhritya", city: "Delhi", patients: 340, rating: 4.6, revenue: "₹17,800", status: "inactive" },
]

const RECENT_CONSULTS = [
  { id: "C-8821", patient: "Arjun M.", doctor: "Dr. Priya Sharma", type: "Video", amount: "₹499", status: "completed", time: "4:30 PM" },
  { id: "C-8820", patient: "Meera K.", doctor: "Dr. Ananya Iyer", type: "Voice", amount: "₹299", status: "ongoing", time: "4:15 PM" },
  { id: "C-8819", patient: "Suresh P.", doctor: "Dr. Rajan Nair", type: "Clinic", amount: "₹600", status: "completed", time: "3:45 PM" },
  { id: "C-8818", patient: "Divya R.", doctor: "Dr. Priya Sharma", type: "Video", amount: "₹499", status: "cancelled", time: "3:00 PM" },
  { id: "C-8817", patient: "Ramesh K.", doctor: "Dr. Meena Gupta", type: "Voice", amount: "₹299", status: "completed", time: "2:30 PM" },
]

const SETTLEMENTS = [
  { doctor: "Dr. Priya Sharma", period: "1–15 May", consults: 42, gross: "₹20,958", platform: "₹2,096", payout: "₹18,862", status: "paid" },
  { doctor: "Dr. Ananya Iyer", period: "1–15 May", consults: 31, gross: "₹9,269", platform: "₹927", payout: "₹8,342", status: "paid" },
  { doctor: "Dr. Rajan Nair", period: "1–15 May", consults: 28, gross: "₹16,800", platform: "₹1,680", payout: "₹15,120", status: "pending" },
  { doctor: "Dr. Meena Gupta", period: "1–15 May", consults: 19, gross: "₹5,681", platform: "₹568", payout: "₹5,113", status: "pending" },
]

export default function AdminDashboardPage() {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const tabParam = searchParams.get("tab") as AdminTab | null
  const [activeTab, setActiveTab] = useState<AdminTab>(
    tabParam &&
      ["overview", "doctors", "patients", "consultations", "plans", "lifestyle", "settlements", "reports"].includes(
        tabParam
      )
      ? tabParam
      : "overview"
  )
  const [search, setSearch] = useState("")
  const [pendingDoctors, setPendingDoctors] = useState(PENDING_DOCTORS)

  useEffect(() => {
    if (tabParam && tabParam !== activeTab) {
      setActiveTab(tabParam)
    }
  }, [tabParam, activeTab])

  const handleTabChange = (tab: AdminTab) => {
    setActiveTab(tab)
    if (tab === "overview") {
      setSearchParams({})
    } else if (tab === "lifestyle") {
      setSearchParams({ tab, sub: "questionnaires" })
    } else {
      setSearchParams({ tab })
    }
  }

  const approveDoctor = (id: string) => {
    setPendingDoctors((prev) => prev.filter((d) => d.id !== id))
    toast.success("Doctor approved! Welcome email sent.")
  }

  const rejectDoctor = (id: string) => {
    setPendingDoctors((prev) => prev.filter((d) => d.id !== id))
    toast.error("Application rejected. Doctor notified.")
  }

  const statusBadge = (status: string) => {
    const map: Record<string, string> = {
      completed: "bg-primary/10 text-primary border-primary/20",
      ongoing: "bg-saffron/20 text-saffron-foreground border-saffron/30",
      cancelled: "bg-destructive/10 text-destructive border-destructive/20",
      active: "bg-primary/10 text-primary border-primary/20",
      inactive: "bg-muted text-muted-foreground border-border",
      paid: "bg-primary/10 text-primary border-primary/20",
      pending: "bg-saffron/20 text-saffron-foreground border-saffron/30",
      review: "bg-muted text-muted-foreground border-border",
    }
    return map[status] || "bg-muted text-muted-foreground"
  }

  return (
    <AdminLayout
      activeTab={activeTab}
      onTabChange={handleTabChange}
      title={activeTab === "overview" ? "Dashboard Overview" : activeTab}
      search={search}
      onSearchChange={setSearch}
    >
            {/* OVERVIEW TAB */}
            {activeTab === "overview" && (
              <div className="space-y-6">
                {/* Stats */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {STATS.map((stat) => (
                    <Card key={stat.label}>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-2">
                          <stat.icon className={`w-4 h-4 ${stat.color}`} />
                          <TrendingUp className="w-3 h-3 text-primary" />
                        </div>
                        <div className="text-2xl font-bold">{stat.value}</div>
                        <div className="text-xs font-medium text-muted-foreground mt-0.5">{stat.label}</div>
                        <div className="text-[10px] text-primary mt-0.5">{stat.change}</div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <div className="grid lg:grid-cols-3 gap-6">
                  {/* Pending Approvals */}
                  <div className="lg:col-span-2">
                    <Card>
                      <CardHeader className="pb-3 flex flex-row items-center justify-between">
                        <CardTitle className="text-base">Pending Doctor Approvals</CardTitle>
                        <Badge className="bg-saffron/20 text-saffron-foreground border-saffron/30">{pendingDoctors.length} pending</Badge>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        {pendingDoctors.length === 0 ? (
                          <div className="text-center py-6 text-muted-foreground text-sm">
                            <CheckCircle className="w-8 h-8 mx-auto mb-2 text-primary" />
                            All applications reviewed
                          </div>
                        ) : (
                          pendingDoctors.map((doc) => (
                            <div key={doc.id} className="flex items-center gap-3 p-3 bg-muted/30 rounded-xl border">
                              <Avatar size="sm">
                                <AvatarFallback className="bg-primary/10 text-primary text-xs font-bold">
                                  {doc.name.split(" ").slice(1).map((n) => n[0]).join("").slice(0, 2)}
                                </AvatarFallback>
                              </Avatar>
                              <div className="flex-1 min-w-0">
                                <div className="font-medium text-sm">{doc.name}</div>
                                <div className="text-xs text-muted-foreground">{doc.degree} · {doc.spec} · {doc.city}</div>
                                <div className="text-[10px] text-muted-foreground mt-0.5">Applied {doc.applied} · {doc.docs} docs uploaded</div>
                              </div>
                              <div className="flex gap-1.5">
                                <Button size="sm" variant="outline" className="h-7 px-2 text-xs gap-1" onClick={() => rejectDoctor(doc.id)}>
                                  <XCircle className="w-3 h-3 text-destructive" />
                                </Button>
                                <Button size="sm" className="h-7 px-2 text-xs gap-1" onClick={() => approveDoctor(doc.id)}>
                                  <CheckCircle className="w-3 h-3" /> Approve
                                </Button>
                              </div>
                            </div>
                          ))
                        )}
                      </CardContent>
                    </Card>
                  </div>

                  {/* Quick Metrics */}
                  <div className="space-y-4">
                    <Card>
                      <CardContent className="p-4 space-y-3">
                        <div className="font-semibold text-sm">Platform Health</div>
                        {[
                          { label: "Doctor Utilization", value: 78 },
                          { label: "Patient Retention", value: 64 },
                          { label: "Payment Success", value: 96 },
                          { label: "Avg. Rating", value: 92 },
                        ].map((m) => (
                          <div key={m.label} className="space-y-1">
                            <div className="flex justify-between text-xs">
                              <span className="text-muted-foreground">{m.label}</span>
                              <span className="font-medium">{m.value}%</span>
                            </div>
                            <Progress value={m.value} className="h-1.5" />
                          </div>
                        ))}
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="p-4 space-y-2.5">
                        <div className="font-semibold text-sm">Today's Alerts</div>
                        {[
                          { text: "3 new doctor applications", type: "info" },
                          { text: "Payment failure spike (2%)", type: "warn" },
                          { text: "₹1.2L settlements due", type: "info" },
                        ].map((alert, i) => (
                          <div key={i} className={`flex items-start gap-2 text-xs p-2 rounded-lg ${alert.type === "warn" ? "bg-saffron/10 border border-saffron/20" : "bg-muted/50"}`}>
                            <AlertCircle className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${alert.type === "warn" ? "text-saffron-foreground" : "text-muted-foreground"}`} />
                            {alert.text}
                          </div>
                        ))}
                      </CardContent>
                    </Card>
                  </div>
                </div>

                {/* Recent Consultations */}
                <Card>
                  <CardHeader className="pb-3 flex flex-row items-center justify-between">
                    <CardTitle className="text-base">Recent Consultations</CardTitle>
                    <Button variant="ghost" size="sm" className="text-xs" onClick={() => handleTabChange("consultations")}>
                      View all <ChevronRight className="w-3 h-3" />
                    </Button>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b bg-muted/30">
                            <th className="text-left px-4 py-2.5 text-xs font-medium text-muted-foreground">ID</th>
                            <th className="text-left px-4 py-2.5 text-xs font-medium text-muted-foreground">Patient</th>
                            <th className="text-left px-4 py-2.5 text-xs font-medium text-muted-foreground hidden sm:table-cell">Doctor</th>
                            <th className="text-left px-4 py-2.5 text-xs font-medium text-muted-foreground">Type</th>
                            <th className="text-left px-4 py-2.5 text-xs font-medium text-muted-foreground">Amount</th>
                            <th className="text-left px-4 py-2.5 text-xs font-medium text-muted-foreground">Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {RECENT_CONSULTS.map((c) => (
                            <tr key={c.id} className="border-b last:border-0 hover:bg-muted/20 transition-colors">
                              <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{c.id}</td>
                              <td className="px-4 py-3 font-medium text-sm">{c.patient}</td>
                              <td className="px-4 py-3 text-sm text-muted-foreground hidden sm:table-cell">{c.doctor}</td>
                              <td className="px-4 py-3"><Badge variant="outline" className="text-[10px]">{c.type}</Badge></td>
                              <td className="px-4 py-3 font-semibold text-sm">{c.amount}</td>
                              <td className="px-4 py-3"><Badge className={`${statusBadge(c.status)} text-[10px]`}>{c.status}</Badge></td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* DOCTORS TAB */}
            {activeTab === "doctors" && (
              <div className="space-y-4">
                <div className="flex items-center gap-3 flex-wrap">
                  <div className="relative flex-1 min-w-48">
                    <Search className="w-3.5 h-3.5 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                    <Input placeholder="Search doctors..." className="pl-8 h-9 text-sm" />
                  </div>
                  <Select defaultValue="all">
                    <SelectTrigger className="w-32 h-9 text-sm">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button size="sm" variant="outline" className="gap-1.5"><Filter className="w-3.5 h-3.5" /> Filter</Button>
                  <Button size="sm" className="gap-1.5 ml-auto"><Download className="w-3.5 h-3.5" /> Export</Button>
                </div>

                <Card>
                  <CardContent className="p-0">
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b bg-muted/30">
                            <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">Doctor</th>
                            <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground hidden sm:table-cell">Specialization</th>
                            <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground hidden md:table-cell">Patients</th>
                            <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground hidden md:table-cell">Rating</th>
                            <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">Revenue</th>
                            <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">Status</th>
                            <th className="px-4 py-3" />
                          </tr>
                        </thead>
                        <tbody>
                          {ALL_DOCTORS.map((d) => (
                            <tr key={d.id} className="border-b last:border-0 hover:bg-muted/20 transition-colors">
                              <td className="px-4 py-3">
                                <div className="flex items-center gap-2.5">
                                  <Avatar size="sm">
                                    <AvatarFallback className="bg-primary/10 text-primary text-xs font-bold">
                                      {d.name.split(" ").slice(1).map((n) => n[0]).join("").slice(0, 2)}
                                    </AvatarFallback>
                                  </Avatar>
                                  <div>
                                    <div className="font-medium text-sm">{d.name}</div>
                                    <div className="text-xs text-muted-foreground">{d.city}</div>
                                  </div>
                                </div>
                              </td>
                              <td className="px-4 py-3 text-sm text-muted-foreground hidden sm:table-cell">{d.spec}</td>
                              <td className="px-4 py-3 text-sm font-medium hidden md:table-cell">{d.patients}</td>
                              <td className="px-4 py-3 hidden md:table-cell">
                                <div className="flex items-center gap-1 text-sm font-medium">
                                  <Star className="w-3 h-3 fill-saffron text-saffron" /> {d.rating}
                                </div>
                              </td>
                              <td className="px-4 py-3 text-sm font-semibold">{d.revenue}</td>
                              <td className="px-4 py-3"><Badge className={`${statusBadge(d.status)} text-[10px]`}>{d.status}</Badge></td>
                              <td className="px-4 py-3">
                                <div className="flex items-center gap-1">
                                  <Button size="sm" variant="ghost" className="h-7 w-7 p-0"><Eye className="w-3.5 h-3.5" /></Button>
                                  <Button size="sm" variant="ghost" className="h-7 w-7 p-0 text-destructive hover:text-destructive"><Trash2 className="w-3.5 h-3.5" /></Button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>

                {/* Pending Applications */}
                {pendingDoctors.length > 0 && (
                  <Card className="border-saffron/20">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center gap-2">
                        <Clock className="w-4 h-4 text-saffron-foreground" /> Pending Applications
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {pendingDoctors.map((doc) => (
                        <div key={doc.id} className="flex items-center gap-3 p-3 bg-saffron/5 rounded-xl border border-saffron/20">
                          <Avatar size="sm">
                            <AvatarFallback className="bg-saffron/20 text-saffron-foreground text-xs font-bold">
                              {doc.name.split(" ").slice(1).map((n) => n[0]).join("").slice(0, 2)}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <div className="font-medium text-sm">{doc.name}</div>
                            <div className="text-xs text-muted-foreground">{doc.degree} · {doc.spec} · {doc.city} · Applied {doc.applied}</div>
                          </div>
                          <Badge className={`${statusBadge(doc.status)} text-[10px] shrink-0`}>{doc.status}</Badge>
                          <div className="flex gap-1.5">
                            <Button size="sm" variant="outline" className="h-8 px-3 text-xs text-destructive border-destructive/30 hover:bg-destructive/5" onClick={() => rejectDoctor(doc.id)}>Reject</Button>
                            <Button size="sm" className="h-8 px-3 text-xs" onClick={() => approveDoctor(doc.id)}>Approve</Button>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                )}
              </div>
            )}

            {/* CONSULTATIONS TAB */}
            {activeTab === "consultations" && (
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: "Today", value: "189", sub: "consultations" },
                    { label: "This Week", value: "1,241", sub: "consultations" },
                    { label: "Completion Rate", value: "91%", sub: "of scheduled" },
                  ].map((s) => (
                    <Card key={s.label}>
                      <CardContent className="p-4 text-center">
                        <div className="text-2xl font-bold text-primary">{s.value}</div>
                        <div className="text-xs text-muted-foreground">{s.label}</div>
                        <div className="text-[10px] text-muted-foreground">{s.sub}</div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <Card>
                  <CardHeader className="pb-3 flex flex-row items-center justify-between">
                    <CardTitle className="text-base">All Consultations</CardTitle>
                    <Button size="sm" variant="outline" className="gap-1.5"><Download className="w-3.5 h-3.5" /> Export CSV</Button>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b bg-muted/30">
                            {["ID", "Patient", "Doctor", "Type", "Time", "Amount", "Status"].map((h) => (
                              <th key={h} className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {RECENT_CONSULTS.map((c) => (
                            <tr key={c.id} className="border-b last:border-0 hover:bg-muted/20">
                              <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{c.id}</td>
                              <td className="px-4 py-3 font-medium">{c.patient}</td>
                              <td className="px-4 py-3 text-muted-foreground">{c.doctor}</td>
                              <td className="px-4 py-3"><Badge variant="outline" className="text-[10px]">{c.type}</Badge></td>
                              <td className="px-4 py-3 text-muted-foreground">{c.time}</td>
                              <td className="px-4 py-3 font-semibold">{c.amount}</td>
                              <td className="px-4 py-3"><Badge className={`${statusBadge(c.status)} text-[10px]`}>{c.status}</Badge></td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* PLANS TAB */}
            {activeTab === "plans" && <PlanDashboard />}

            {activeTab === "lifestyle" && <LifestyleHub />}

            {/* SETTLEMENTS TAB */}
            {activeTab === "settlements" && (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <h2 className="font-semibold text-sm flex-1">Doctor Settlements</h2>
                  <Select defaultValue="may">
                    <SelectTrigger className="w-36 h-9 text-sm">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="may">May 2025</SelectItem>
                      <SelectItem value="apr">April 2025</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button size="sm" variant="outline" className="gap-1.5"><Download className="w-3.5 h-3.5" /> Export</Button>
                </div>
                <Card>
                  <CardContent className="p-0">
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b bg-muted/30">
                            {["Doctor", "Period", "Consults", "Gross", "Platform Fee", "Payout", "Status"].map((h) => (
                              <th key={h} className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {SETTLEMENTS.map((s) => (
                            <tr key={s.doctor} className="border-b last:border-0 hover:bg-muted/20">
                              <td className="px-4 py-3 font-medium">{s.doctor}</td>
                              <td className="px-4 py-3 text-muted-foreground text-xs">{s.period}</td>
                              <td className="px-4 py-3">{s.consults}</td>
                              <td className="px-4 py-3">{s.gross}</td>
                              <td className="px-4 py-3 text-destructive">{s.platform}</td>
                              <td className="px-4 py-3 font-semibold text-primary">{s.payout}</td>
                              <td className="px-4 py-3">
                                <div className="flex items-center gap-2">
                                  <Badge className={`${statusBadge(s.status)} text-[10px]`}>{s.status}</Badge>
                                  {s.status === "pending" && (
                                    <Button size="sm" className="h-6 px-2 text-[10px]" onClick={() => toast.success(`Settlement initiated for ${s.doctor}`)}>Pay</Button>
                                  )}
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* REPORTS TAB */}
            {activeTab === "reports" && (
              <div className="space-y-4">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    { title: "Consultation Report", desc: "All consultations with status, doctor, and revenue breakdown", action: "Generate" },
                    { title: "Revenue Report", desc: "Platform earnings, doctor payouts, and plan revenue by period", action: "Generate" },
                    { title: "Doctor Performance", desc: "Ratings, consultation counts, patient retention per doctor", action: "Generate" },
                    { title: "Patient Activity", desc: "New vs returning patients, engagement, wellness scores", action: "Generate" },
                    { title: "Settlement Summary", desc: "Payout history, pending settlements, fee breakdown", action: "Generate" },
                    { title: "Plan Analytics", desc: "Plan adoption, renewal rates, revenue per plan", action: "Generate" },
                  ].map((report) => (
                    <Card key={report.title} className="hover:border-primary/40 transition-colors">
                      <CardContent className="p-5 space-y-3">
                        <h3 className="font-semibold text-sm">{report.title}</h3>
                        <p className="text-xs text-muted-foreground">{report.desc}</p>
                        <Button size="sm" variant="outline" className="w-full gap-2" onClick={() => toast.success(`${report.title} generating...`)}>
                          <Download className="w-3.5 h-3.5" /> {report.action} Report
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* PATIENTS TAB */}
            {activeTab === "patients" && (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="relative flex-1">
                    <Search className="w-3.5 h-3.5 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                    <Input placeholder="Search patients..." className="pl-8 h-9 text-sm" />
                  </div>
                  <Button size="sm" variant="outline" className="gap-1.5"><Filter className="w-3.5 h-3.5" /> Filter</Button>
                  <Button size="sm" variant="outline" className="gap-1.5"><Download className="w-3.5 h-3.5" /> Export</Button>
                </div>
                <Card>
                  <CardContent className="p-6 text-center space-y-3">
                    <Users className="w-10 h-10 text-muted-foreground mx-auto" />
                    <h3 className="font-semibold">Patient Management</h3>
                    <p className="text-sm text-muted-foreground">4,821 registered patients. Use search and filters to manage patient accounts, view consultation history, and handle support requests.</p>
                    <div className="grid grid-cols-3 gap-4 mt-4">
                      {[
                        { label: "Active Users", value: "3,420" },
                        { label: "With Plans", value: "571" },
                        { label: "Avg. Consults", value: "3.2" },
                      ].map((s) => (
                        <div key={s.label} className="p-3 bg-muted/40 rounded-xl">
                          <div className="text-xl font-bold text-primary">{s.value}</div>
                          <div className="text-xs text-muted-foreground">{s.label}</div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
    </AdminLayout>
  )
}
