import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Leaf, ArrowRight } from "lucide-react"

export default function SignupPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: "", phone: "", email: "" })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    navigate("/otp")
  }

  return (
    <div className="min-h-screen bg-background flex">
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
          <div className="space-y-3">
            <h2 className="text-2xl font-bold">Begin your Ayurvedic journey today.</h2>
            <p className="text-muted-foreground">50,000+ patients trust us for personalised, holistic care. Your wellness profile helps our doctors understand you better.</p>
          </div>
          <div className="bg-card rounded-xl border p-4 space-y-2">
            <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider">What happens next</div>
            {["Create your account", "Build your wellness profile", "Consult with a doctor", "Receive your care plan"].map((s, i) => (
              <div key={s} className="flex items-center gap-3 text-sm">
                <div className="w-5 h-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold shrink-0">{i + 1}</div>
                {s}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-sm space-y-6">
          <Link to="/" className="flex items-center gap-2 lg:hidden mb-6">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Leaf className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-bold">Krishna Herbal</span>
          </Link>

          <div>
            <h1 className="text-2xl font-bold">Create your account</h1>
            <p className="text-muted-foreground text-sm mt-1">It takes less than 2 minutes.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" placeholder="Your full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="h-11" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="phone">Mobile Number</Label>
              <Input id="phone" type="tel" placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="h-11" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="email">Email <span className="text-muted-foreground font-normal">(optional)</span></Label>
              <Input id="email" type="email" placeholder="you@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="h-11" />
            </div>
            <Button type="submit" className="w-full h-11 gap-2">
              Continue <ArrowRight className="w-4 h-4" />
            </Button>
          </form>

          <Separator />

          <p className="text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link to="/login" className="text-primary font-medium hover:underline">Sign in</Link>
          </p>
          <p className="text-center text-xs text-muted-foreground">
            By signing up, you agree to our <span className="underline cursor-pointer">Terms</span> and <span className="underline cursor-pointer">Privacy Policy</span>
          </p>
        </div>
      </div>
    </div>
  )
}
