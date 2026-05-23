import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Leaf,
  Users,
  UserCheck,
  TrendingUp,
  IndianRupee,
  Search,
  Shield,
  Bell,
  Settings,
  Star,
  Calendar,
  Download,
  ClipboardList,
} from "lucide-react"
import type { ReactNode } from "react"

export type AdminTab =
  | "overview"
  | "doctors"
  | "patients"
  | "consultations"
  | "plans"
  | "lifestyle"
  | "settlements"
  | "reports"

const NAV_ITEMS: { id: AdminTab; label: string; icon: typeof TrendingUp; path?: string }[] = [
  { id: "overview", label: "Overview", icon: TrendingUp },
  { id: "doctors", label: "Doctors", icon: UserCheck },
  { id: "patients", label: "Patients", icon: Users },
  { id: "consultations", label: "Consultations", icon: Calendar },
  { id: "plans", label: "Plans", icon: Star },
  { id: "lifestyle", label: "Lifestyle Profiles", icon: ClipboardList },
  { id: "settlements", label: "Settlements", icon: IndianRupee },
  { id: "reports", label: "Reports", icon: Download },
]

interface AdminLayoutProps {
  activeTab: AdminTab
  onTabChange: (tab: AdminTab) => void
  title: string
  subtitle?: string
  search?: string
  onSearchChange?: (value: string) => void
  headerActions?: ReactNode
  children: ReactNode
}

export default function AdminLayout({
  activeTab,
  onTabChange,
  title,
  subtitle = "Thursday, 23 May 2025",
  search = "",
  onSearchChange,
  headerActions,
  children,
}: AdminLayoutProps) {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-muted/30 flex flex-col">
      <div className="flex flex-1">
        <div className="w-56 hidden lg:flex flex-col bg-card border-r min-h-screen sticky top-0">
          <div className="p-4 border-b">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
                <Leaf className="w-4 h-4 text-primary-foreground" />
              </div>
              <div>
                <div className="font-bold text-sm">Krishna Herbal</div>
                <div className="text-[10px] text-muted-foreground">Admin Console</div>
              </div>
            </div>
          </div>
          <nav className="flex-1 p-3 space-y-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onTabChange(item.id)}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === item.id
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <item.icon className="w-4 h-4 shrink-0" />
                {item.label}
              </button>
            ))}
          </nav>
          <div className="p-3 border-t space-y-1">
            <button
              type="button"
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:bg-muted"
            >
              <Settings className="w-4 h-4" /> Settings
            </button>
            <button
              type="button"
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:bg-muted"
              onClick={() => navigate("/")}
            >
              <Shield className="w-4 h-4" /> Logout
            </button>
          </div>
        </div>

        <div className="flex-1 flex flex-col min-w-0">
          <div className="bg-card border-b px-6 py-3 flex items-center justify-between sticky top-0 z-10 gap-4">
            <div className="min-w-0">
              <h1 className="font-bold truncate">{title}</h1>
              <p className="text-xs text-muted-foreground">{subtitle}</p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              {onSearchChange && (
                <div className="relative hidden sm:block">
                  <Search className="w-3.5 h-3.5 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                  <Input
                    placeholder="Search..."
                    className="h-8 pl-8 w-48 text-xs"
                    value={search}
                    onChange={(e) => onSearchChange(e.target.value)}
                  />
                </div>
              )}
              {headerActions}
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="w-4 h-4" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-destructive" />
              </Button>
              <Avatar size="sm">
                <AvatarFallback className="bg-primary text-primary-foreground text-xs font-bold">
                  AD
                </AvatarFallback>
              </Avatar>
            </div>
          </div>

          <div className="p-6">
            <div className="lg:hidden mb-4">
              <Select value={activeTab} onValueChange={(v) => onTabChange(v as AdminTab)}>
                <SelectTrigger className="h-9">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {NAV_ITEMS.map((item) => (
                    <SelectItem key={item.id} value={item.id}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}
