import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Leaf, Phone, ArrowRight } from "lucide-react"

export default function LoginPage() {
  const navigate = useNavigate()
  const [method, setMethod] = useState<"phone" | "email">("phone")
  const [value, setValue] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    navigate("/otp")
  }

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary/10 via-background to-saffron/10 items-center justify-center p-12 border-r">
        <div className="max-w-sm space-y-8">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <Leaf className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <div className="font-bold text-lg">Krishna Herbal</div>
              <div className="text-xs text-muted-foreground tracking-widest uppercase">Ayurvedic Wellness</div>
            </div>
          </Link>
          <div className="space-y-4">
            <h2 className="text-2xl font-bold leading-tight">Your wellness journey begins here.</h2>
            <p className="text-muted-foreground">Access your consultations, prescriptions, wellness plans, and more — all in one calming space.</p>
          </div>
          <div className="space-y-3">
            {["Certified Ayurvedic Doctors", "Instant Digital Prescriptions", "Personalised Wellness Plans", "Secure & Private"].map((f) => (
              <div key={f} className="flex items-center gap-3 text-sm">
                <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-primary text-xs">✓</span>
                </div>
                {f}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right form */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-sm space-y-6">
          <Link to="/" className="flex items-center gap-2 lg:hidden mb-6">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Leaf className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-bold">Krishna Herbal</span>
          </Link>

          <div>
            <h1 className="text-2xl font-bold">Welcome back</h1>
            <p className="text-muted-foreground text-sm mt-1">Sign in to continue your wellness journey</p>
          </div>

          {/* Method toggle */}
          <div className="flex rounded-lg border bg-muted/50 p-1 gap-1">
            <button
              onClick={() => setMethod("phone")}
              className={`flex-1 text-sm py-1.5 rounded-md transition-all font-medium ${method === "phone" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground"}`}
            >
              <Phone className="w-3 h-3 inline mr-1.5" />Phone
            </button>
            <button
              onClick={() => setMethod("email")}
              className={`flex-1 text-sm py-1.5 rounded-md transition-all font-medium ${method === "email" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground"}`}
            >
              Email
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="value">{method === "phone" ? "Mobile Number" : "Email Address"}</Label>
              <Input
                id="value"
                type={method === "phone" ? "tel" : "email"}
                placeholder={method === "phone" ? "+91 XXXXX XXXXX" : "you@example.com"}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className="h-11"
              />
            </div>
            <Button type="submit" className="w-full h-11 gap-2">
              Send OTP <ArrowRight className="w-4 h-4" />
            </Button>
          </form>

          <div className="relative">
            <Separator />
            <span className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 bg-background px-2 text-xs text-muted-foreground">or continue as</span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {[
              { label: "Patient", path: "/dashboard" },
              { label: "Doctor", path: "/doctor-portal" },
              { label: "Admin", path: "/admin" },
            ].map((role) => (
              <Button key={role.label} variant="outline" size="sm" onClick={() => navigate(role.path)} className="text-xs">
                {role.label}
              </Button>
            ))}
          </div>

          <p className="text-center text-sm text-muted-foreground">
            New to Krishna Herbal?{" "}
            <Link to="/signup" className="text-primary font-medium hover:underline">Create account</Link>
          </p>

          <p className="text-center text-xs text-muted-foreground leading-relaxed">
            By continuing, you agree to our{" "}
            <span className="underline cursor-pointer">Terms of Service</span> and{" "}
            <span className="underline cursor-pointer">Privacy Policy</span>
          </p>
        </div>
      </div>
    </div>
  )
}
