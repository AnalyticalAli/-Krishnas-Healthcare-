import { Link, useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler"
import { Leaf, Menu, X, Bell, ChevronDown } from "lucide-react"
import { useState } from "react"

interface NavbarProps {
  variant?: "landing" | "app"
  userName?: string
  role?: "patient" | "doctor" | "admin"
}

export default function Navbar({ variant = "landing", userName, role }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const navigate = useNavigate()

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary">
              <Leaf className="w-4 h-4 text-primary-foreground" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-bold text-sm text-foreground">Krishna</span>
              <span className="text-[10px] text-muted-foreground tracking-widest uppercase">Herbal</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          {variant === "landing" && (
            <nav className="hidden md:flex items-center gap-6">
              <Link to="/consult" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Consult</Link>
              <Link to="/find-doctor" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Doctors</Link>
              <Link to="/plans" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Plans</Link>
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors outline-none">
                  More <ChevronDown className="w-3 h-3" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem asChild><Link to="/find-doctor">Find Doctor</Link></DropdownMenuItem>
                  <DropdownMenuItem asChild><Link to="/lifestyle-profile">Wellness Profile</Link></DropdownMenuItem>
                  <DropdownMenuItem asChild><Link to="/doctor-portal">Doctor Portal</Link></DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </nav>
          )}

          {variant === "app" && (
            <nav className="hidden md:flex items-center gap-6">
              <Link to="/dashboard" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Dashboard</Link>
              <Link to="/consult" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Consult</Link>
              <Link to="/plans" className="text-sm text-muted-foreground hover:text-foreground transition-colors">My Plans</Link>
            </nav>
          )}

          {/* Right CTA */}
          <div className="flex items-center gap-3">
            <AnimatedThemeToggler
              className="inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-input bg-background text-foreground shadow-xs transition-colors hover:bg-accent hover:text-accent-foreground [&_svg]:size-4"
            />
            {!userName ? (
              <>
                <Button variant="ghost" size="sm" onClick={() => navigate("/login")} className="hidden md:inline-flex">
                  Login
                </Button>
                <Button size="sm" onClick={() => navigate("/signup")} className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Get Started
                </Button>
              </>
            ) : (
              <>
                <Button variant="ghost" size="icon" className="relative">
                  <Bell className="w-4 h-4" />
                  <Badge className="absolute -top-1 -right-1 h-4 w-4 p-0 flex items-center justify-center text-[9px]">3</Badge>
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="flex items-center gap-2 h-8 px-2">
                      <Avatar size="sm">
                        <AvatarFallback className="bg-primary/10 text-primary text-xs">
                          {userName.slice(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm hidden sm:inline">{userName}</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48">
                    {role === "patient" && <>
                      <DropdownMenuItem asChild><Link to="/dashboard">Dashboard</Link></DropdownMenuItem>
                      <DropdownMenuItem asChild><Link to="/prescription">Prescriptions</Link></DropdownMenuItem>
                      <DropdownMenuItem asChild><Link to="/reminders">Reminders</Link></DropdownMenuItem>
                    </>}
                    {role === "doctor" && <DropdownMenuItem asChild><Link to="/doctor-portal">Doctor Portal</Link></DropdownMenuItem>}
                    {role === "admin" && <DropdownMenuItem asChild><Link to="/admin">Admin</Link></DropdownMenuItem>}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => navigate("/")}>Logout</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            )}
            <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </Button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <div className="md:hidden border-t py-4 flex flex-col gap-3">
            <Link to="/consult" className="text-sm px-2 py-1.5 rounded hover:bg-accent" onClick={() => setMobileOpen(false)}>Consult</Link>
            <Link to="/find-doctor" className="text-sm px-2 py-1.5 rounded hover:bg-accent" onClick={() => setMobileOpen(false)}>Find Doctor</Link>
            <Link to="/plans" className="text-sm px-2 py-1.5 rounded hover:bg-accent" onClick={() => setMobileOpen(false)}>Plans</Link>
            <div className="flex items-center gap-2 px-2 py-1.5">
              <span className="text-sm text-muted-foreground">Theme</span>
              <AnimatedThemeToggler
                className="inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-input bg-background text-foreground shadow-xs transition-colors hover:bg-accent hover:text-accent-foreground [&_svg]:size-4"
              />
            </div>
            {!userName && (
              <div className="flex gap-2 pt-2">
                <Button variant="outline" size="sm" className="flex-1" onClick={() => { navigate("/login"); setMobileOpen(false) }}>Login</Button>
                <Button size="sm" className="flex-1" onClick={() => { navigate("/signup"); setMobileOpen(false) }}>Sign Up</Button>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  )
}
