import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import Navbar from "@/components/Navbar"
import { Download, Share2, Bell, ShoppingCart, CircleCheck as CheckCircle, Leaf, ArrowRight } from "lucide-react"

const MEDICINES = [
  { name: "Ashwagandha Churna", dose: "1 tsp with warm milk", freq: "Twice daily", duration: "3 months", timing: "After meals" },
  { name: "Triphala Churna", dose: "1 tsp with warm water", freq: "Once daily", duration: "2 months", timing: "Bedtime" },
  { name: "Guduchi Sattva", dose: "500mg tablet", freq: "Twice daily", duration: "2 months", timing: "After meals" },
  { name: "Avipattikar Churna", dose: "½ tsp with water", freq: "Twice daily", duration: "1 month", timing: "Before meals" },
]

export default function PrescriptionPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar variant="app" userName="Arjun M." role="patient" />

      <main className="flex-1 mx-auto max-w-3xl w-full px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <div>
            <h1 className="text-xl font-bold">Prescription</h1>
            <p className="text-sm text-muted-foreground">Issued on 23 May 2025 • Dr. Priya Sharma</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="gap-2"><Download className="w-3.5 h-3.5" /> PDF</Button>
            <Button variant="outline" size="sm" className="gap-2"><Share2 className="w-3.5 h-3.5" /> Share</Button>
          </div>
        </div>

        {/* Prescription Header */}
        <Card className="mb-5 bg-primary/5 border-primary/20">
          <CardContent className="p-5">
            <div className="flex items-start justify-between flex-wrap gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Leaf className="w-4 h-4 text-primary" />
                  <span className="font-bold text-primary">Krishna Herbal</span>
                </div>
                <div className="text-sm font-semibold">Dr. Priya Sharma, BAMS, MD (Ayurveda)</div>
                <div className="text-xs text-muted-foreground">Reg. No. AYUSH-2024-KA-4821</div>
              </div>
              <div className="text-right text-xs text-muted-foreground">
                <div className="font-mono font-semibold text-foreground">Rx #KH-2025-8842</div>
                <div>Date: 23 May 2025</div>
                <div>Valid: 3 months</div>
              </div>
            </div>
            <Separator className="my-3" />
            <div className="grid sm:grid-cols-2 gap-3 text-sm">
              <div>
                <span className="text-xs text-muted-foreground">Patient</span>
                <div className="font-medium">Arjun Mehta, 34 yrs</div>
              </div>
              <div>
                <span className="text-xs text-muted-foreground">Diagnosis</span>
                <div className="font-medium">Pitta-Kapha Imbalance • Digestive Disorder</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Medicines */}
        <Card className="mb-5">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Prescribed Medicines</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y">
              {MEDICINES.map((med, i) => (
                <div key={med.name} className="p-4 flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 font-bold text-primary text-sm">
                      {i + 1}
                    </div>
                    <div>
                      <div className="font-semibold text-sm">{med.name}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">{med.dose}</div>
                      <div className="flex gap-3 mt-1">
                        <Badge variant="outline" className="text-[10px] py-0 px-2">{med.freq}</Badge>
                        <Badge variant="outline" className="text-[10px] py-0 px-2">{med.timing}</Badge>
                      </div>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-xs font-medium text-primary">{med.duration}</div>
                    <div className="text-[10px] text-muted-foreground">duration</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Dietary Advice */}
        <Card className="mb-5">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Dietary Recommendations</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div>
              <div className="text-xs font-semibold text-primary mb-1">Include</div>
              <div className="flex flex-wrap gap-1.5">
                {["Moong dal", "Rice (light)", "Buttermilk", "Ginger tea", "Pomegranate", "Coconut water"].map((f) => (
                  <Badge key={f} className="bg-primary/10 text-primary border-primary/20 text-xs hover:bg-primary/10">{f}</Badge>
                ))}
              </div>
            </div>
            <div>
              <div className="text-xs font-semibold text-destructive mb-1">Avoid</div>
              <div className="flex flex-wrap gap-1.5">
                {["Spicy food", "Deep fried", "Alcohol", "Carbonated drinks", "Excessive sugar"].map((f) => (
                  <Badge key={f} variant="outline" className="text-destructive border-destructive/30 text-xs">{f}</Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Lifestyle */}
        <Card className="mb-6">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Lifestyle Guidelines</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {[
                "Wake before sunrise (5:30–6:00 AM) for optimal Agni balance",
                "30 minutes of light walking after dinner",
                "Avoid screen time 1 hour before sleep",
                "Warm oil self-massage (Abhyanga) twice weekly",
                "Practice 10 minutes of deep breathing daily",
              ].map((item) => (
                <div key={item} className="flex items-start gap-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  {item}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Follow-up */}
        <div className="flex items-center justify-between p-4 bg-muted/40 rounded-xl border mb-6">
          <div>
            <div className="font-semibold text-sm">Follow-up Consultation</div>
            <div className="text-xs text-muted-foreground">Recommended in 4–6 weeks to review progress</div>
          </div>
          <Button size="sm" variant="outline" onClick={() => navigate("/consultation-type")} className="gap-1.5 shrink-0">
            Book <ArrowRight className="w-3.5 h-3.5" />
          </Button>
        </div>

        {/* Actions */}
        <div className="grid sm:grid-cols-3 gap-3">
          <Button variant="outline" className="gap-2">
            <Bell className="w-4 h-4" /> Set Reminders
          </Button>
          <Button variant="outline" className="gap-2">
            <ShoppingCart className="w-4 h-4" /> Order Medicines
          </Button>
          <Button variant="outline" className="gap-2">
            <Share2 className="w-4 h-4" /> Share via WhatsApp
          </Button>
        </div>
      </main>
    </div>
  )
}
