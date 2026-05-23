import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import Navbar from "@/components/Navbar"
import StepIndicator from "@/components/StepIndicator"
import { Video, Star, Clock, ArrowRight, Shield } from "lucide-react"

const STEPS = [{ label: "Type" }, { label: "Doctor" }, { label: "Slot" }, { label: "Intake" }, { label: "Payment" }]

const DATES = Array.from({ length: 7 }, (_, i) => {
  const d = new Date()
  d.setDate(d.getDate() + i)
  return {
    date: d.getDate(),
    day: d.toLocaleDateString("en", { weekday: "short" }),
    month: d.toLocaleDateString("en", { month: "short" }),
    full: d.toLocaleDateString("en", { weekday: "long", month: "long", day: "numeric" }),
  }
})

const SLOTS: Record<string, string[]> = {
  morning: ["9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM"],
  afternoon: ["2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM"],
  evening: ["5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM"],
}

const UNAVAILABLE = ["9:00 AM", "10:00 AM", "2:00 PM", "5:30 PM"]

export default function SlotBookingPage() {
  const navigate = useNavigate()
  const [selectedDate, setSelectedDate] = useState(0)
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null)

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar variant="landing" />

      <main className="flex-1 mx-auto max-w-3xl w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <StepIndicator steps={STEPS} currentStep={2} />
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-6">
            {/* Date Picker */}
            <div>
              <h2 className="font-semibold mb-3">Select Date</h2>
              <div className="flex gap-2 overflow-x-auto pb-1">
                {DATES.map((d, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedDate(i)}
                    className={`flex flex-col items-center min-w-[60px] px-3 py-3 rounded-xl border transition-all ${
                      i === selectedDate
                        ? "bg-primary border-primary text-primary-foreground shadow-sm"
                        : "bg-card border-border hover:border-primary/40"
                    }`}
                  >
                    <span className="text-[10px] font-medium uppercase tracking-wide">{d.day}</span>
                    <span className="text-lg font-bold mt-0.5">{d.date}</span>
                    <span className="text-[10px]">{d.month}</span>
                    {i === 0 && <span className="text-[9px] mt-0.5 opacity-80">Today</span>}
                  </button>
                ))}
              </div>
            </div>

            {/* Time Slots */}
            <div className="space-y-5">
              {Object.entries(SLOTS).map(([period, slots]) => (
                <div key={period}>
                  <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2.5 capitalize">{period}</h3>
                  <div className="flex flex-wrap gap-2">
                    {slots.map((slot) => {
                      const unavail = UNAVAILABLE.includes(slot)
                      return (
                        <button
                          key={slot}
                          disabled={unavail}
                          onClick={() => setSelectedSlot(slot)}
                          className={`px-3.5 py-2 rounded-lg text-xs font-medium border transition-all ${
                            unavail
                              ? "opacity-40 cursor-not-allowed bg-muted border-transparent"
                              : selectedSlot === slot
                              ? "bg-primary border-primary text-primary-foreground shadow-sm"
                              : "bg-card border-border hover:border-primary/40 hover:bg-primary/5"
                          }`}
                        >
                          {slot}
                        </button>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded bg-primary" /> Available</div>
              <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded bg-muted border" /> Booked</div>
              <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded border-2 border-primary" /> Selected</div>
            </div>
          </div>

          {/* Summary Sidebar */}
          <div className="space-y-4">
            <Card>
              <CardContent className="p-4 space-y-4">
                <h3 className="font-semibold text-sm">Booking Summary</h3>

                <div className="flex items-center gap-3">
                  <Avatar size="sm">
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold text-xs">PS</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="text-sm font-medium">Dr. Priya Sharma</div>
                    <div className="flex items-center gap-0.5 text-xs">
                      <Star className="w-3 h-3 fill-saffron text-saffron" />
                      <span>4.9 • 842 reviews</span>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Consultation</span>
                    <span className="flex items-center gap-1"><Video className="w-3 h-3" /> Video</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Date</span>
                    <span>{DATES[selectedDate].full}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Time</span>
                    <span className={selectedSlot ? "text-primary font-medium" : "text-muted-foreground italic"}>
                      {selectedSlot || "Not selected"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Duration</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> 25–30 mins</span>
                  </div>
                </div>

                <Separator />

                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Consultation fee</span>
                    <span>₹499</span>
                  </div>
                  <div className="flex justify-between text-primary">
                    <span>Platform discount</span>
                    <span>-₹50</span>
                  </div>
                  <div className="flex justify-between font-semibold text-sm pt-1 border-t">
                    <span>Total</span>
                    <span>₹449</span>
                  </div>
                </div>

                <Button className="w-full gap-2" disabled={!selectedSlot} onClick={() => navigate("/medical-intake")}>
                  Confirm Slot <ArrowRight className="w-3.5 h-3.5" />
                </Button>

                <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground justify-center">
                  <Shield className="w-3 h-3" /> Free cancellation up to 2 hrs before
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
