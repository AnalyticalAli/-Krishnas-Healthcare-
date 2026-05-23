import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { CircleCheck as CheckCircle, Video, Calendar, Clock, ArrowRight, Bell, Download, Share2 } from "lucide-react"

export default function PaymentSuccessPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="w-full max-w-md space-y-6">
        {/* Success Animation */}
        <div className="text-center space-y-3">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto border-4 border-primary/20">
            <CheckCircle className="w-10 h-10 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Booking Confirmed!</h1>
            <p className="text-muted-foreground text-sm mt-1">Your consultation is scheduled. Get ready to heal.</p>
          </div>
        </div>

        {/* Booking Card */}
        <Card>
          <CardContent className="p-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Video className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="font-semibold text-sm">Video Consultation</div>
                <div className="text-xs text-muted-foreground">with Dr. Priya Sharma</div>
              </div>
              <Badge className="ml-auto bg-primary/10 text-primary border-primary/20 text-xs">Confirmed</Badge>
            </div>

            <Separator />

            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <div className="text-xs text-muted-foreground">Date</div>
                <div className="font-medium flex items-center gap-1 mt-0.5"><Calendar className="w-3.5 h-3.5 text-primary" /> Today</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Time</div>
                <div className="font-medium flex items-center gap-1 mt-0.5"><Clock className="w-3.5 h-3.5 text-primary" /> 4:30 PM</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Booking ID</div>
                <div className="font-medium font-mono text-xs mt-0.5">KH-2025-8842</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Amount Paid</div>
                <div className="font-semibold text-primary mt-0.5">₹349</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Pre-consult checklist */}
        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="p-4 space-y-3">
            <h3 className="font-semibold text-sm">Before your consultation</h3>
            <div className="space-y-2">
              {[
                "Check your internet connection",
                "Find a quiet, private space",
                "Have your reports & medicines ready",
                "Write down your key questions",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-xs">
                  <div className="w-4 h-4 rounded-full border-2 border-primary/40 flex items-center justify-center shrink-0" />
                  {item}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Reminder setup */}
        <div className="flex items-center gap-3 p-3.5 bg-muted/50 rounded-xl border cursor-pointer hover:bg-accent transition-colors" onClick={() => navigate("/reminders")}>
          <Bell className="w-5 h-5 text-primary shrink-0" />
          <div className="flex-1">
            <div className="text-sm font-medium">Set a reminder</div>
            <div className="text-xs text-muted-foreground">We'll notify you 30 mins before</div>
          </div>
          <ArrowRight className="w-4 h-4 text-muted-foreground" />
        </div>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-3">
          <Button variant="outline" className="gap-2 text-xs" onClick={() => {}}>
            <Download className="w-3.5 h-3.5" /> Download Receipt
          </Button>
          <Button variant="outline" className="gap-2 text-xs" onClick={() => {}}>
            <Share2 className="w-3.5 h-3.5" /> Share Details
          </Button>
        </div>

        <div className="flex flex-col gap-2">
          <Button onClick={() => navigate("/consultation-room")} className="gap-2">
            <Video className="w-4 h-4" /> Join Consultation Room
          </Button>
          <Button variant="ghost" onClick={() => navigate("/dashboard")} className="text-muted-foreground">
            Go to Dashboard
          </Button>
        </div>
      </div>
    </div>
  )
}
