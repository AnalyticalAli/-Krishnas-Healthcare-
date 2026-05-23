import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { Video, VideoOff, Mic, MicOff, Phone, MessageSquare, Clock, Wifi, WifiOff, ArrowRight, Star } from "lucide-react"

type ConsultState = "waiting" | "connecting" | "active" | "ended" | "poor_network"

export default function ConsultationRoomPage() {
  const navigate = useNavigate()
  const [state, setState] = useState<ConsultState>("waiting")
  const [muted, setMuted] = useState(false)
  const [videoOff, setVideoOff] = useState(false)
  const [timer] = useState("24:38")

  return (
    <div className="min-h-screen bg-foreground flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-primary-foreground text-xs font-bold">KH</span>
          </div>
          <div>
            <div className="text-white text-sm font-medium">Krishna Herbal</div>
            <div className="text-white/50 text-[10px]">Consultation Room</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {state === "active" && (
            <>
              <Badge className="bg-red-500/20 text-red-300 border-red-400/30 gap-1 text-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" /> LIVE
              </Badge>
              <Badge className="bg-white/10 text-white/70 border-white/10 gap-1 text-xs">
                <Clock className="w-3 h-3" /> {timer}
              </Badge>
            </>
          )}
          {state === "poor_network" && (
            <Badge className="bg-amber-500/20 text-amber-300 border-amber-400/30 gap-1 text-xs">
              <WifiOff className="w-3 h-3" /> Poor Network
            </Badge>
          )}
        </div>
      </div>

      {/* Main Area */}
      <div className="flex-1 flex items-center justify-center p-4">
        {/* Waiting State */}
        {state === "waiting" && (
          <div className="text-center space-y-6 max-w-sm">
            <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto border-4 border-primary/30 animate-pulse">
              <span className="text-4xl">🧘</span>
            </div>
            <div>
              <h2 className="text-white text-xl font-semibold">Getting ready...</h2>
              <p className="text-white/60 text-sm mt-1">Your consultation starts in <span className="text-white font-medium">2 minutes</span></p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-left space-y-3">
              <div className="flex items-center gap-3">
                <Avatar size="sm">
                  <AvatarFallback className="bg-primary text-primary-foreground">PS</AvatarFallback>
                </Avatar>
                <div>
                  <div className="text-white text-sm font-medium">Dr. Priya Sharma</div>
                  <div className="text-white/50 text-xs flex items-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" /> Joining shortly...
                  </div>
                </div>
              </div>
              <Separator className="border-white/10" />
              <div className="text-xs text-white/50">While you wait — ensure you're in a quiet place with good lighting.</div>
            </div>
            <Button onClick={() => setState("active")} className="gap-2">
              <Video className="w-4 h-4" /> Join Now
            </Button>
          </div>
        )}

        {/* Active State */}
        {state === "active" && (
          <div className="w-full max-w-2xl space-y-4">
            {/* Video grid */}
            <div className="grid grid-cols-3 gap-3">
              {/* Doctor video (main) */}
              <div className="col-span-2 aspect-video bg-gradient-to-br from-primary/20 to-foreground/80 rounded-2xl flex items-center justify-center border border-white/10 relative">
                <div className="text-center space-y-2">
                  <Avatar className="w-16 h-16 mx-auto">
                    <AvatarFallback className="bg-primary/30 text-white text-2xl font-bold">PS</AvatarFallback>
                  </Avatar>
                  <div className="text-white/70 text-xs">Dr. Priya Sharma</div>
                </div>
                <div className="absolute bottom-2 left-2 flex items-center gap-1.5 bg-black/40 px-2 py-1 rounded-md">
                  <Mic className="w-3 h-3 text-white" />
                  <span className="text-xs text-white">Dr. Priya</span>
                </div>
              </div>

              {/* Patient video (small) */}
              <div className="aspect-video bg-gradient-to-br from-muted/30 to-foreground/60 rounded-2xl flex items-center justify-center border border-white/10 relative">
                {videoOff ? (
                  <VideoOff className="w-8 h-8 text-white/40" />
                ) : (
                  <span className="text-3xl">🙂</span>
                )}
                <div className="absolute bottom-2 left-2 flex items-center gap-1.5 bg-black/40 px-1.5 py-0.5 rounded-md">
                  <span className="text-[10px] text-white">You</span>
                </div>
              </div>
            </div>

            {/* Simulated states */}
            <div className="flex gap-2 justify-center">
              <button onClick={() => setState("poor_network")} className="text-[10px] text-white/30 hover:text-white/60 transition-colors">Simulate Poor Network</button>
              <span className="text-white/20">|</span>
              <button onClick={() => setState("ended")} className="text-[10px] text-white/30 hover:text-white/60 transition-colors">End Call</button>
            </div>
          </div>
        )}

        {/* Poor Network */}
        {state === "poor_network" && (
          <div className="text-center space-y-4 max-w-sm">
            <div className="w-16 h-16 rounded-full bg-amber-500/20 flex items-center justify-center mx-auto">
              <WifiOff className="w-8 h-8 text-amber-400" />
            </div>
            <div>
              <h2 className="text-white text-lg font-semibold">Connection unstable</h2>
              <p className="text-white/60 text-sm mt-1">Try moving closer to your WiFi router or switching to mobile data.</p>
            </div>
            <div className="flex gap-3 justify-center">
              <Button variant="outline" onClick={() => setState("active")} className="border-white/20 text-white hover:bg-white/10 gap-2">
                <Wifi className="w-4 h-4" /> Reconnect
              </Button>
              <Button variant="outline" onClick={() => setState("active")} className="border-white/20 text-white hover:bg-white/10 gap-2">
                <Phone className="w-4 h-4" /> Switch to Voice
              </Button>
            </div>
          </div>
        )}

        {/* Ended State */}
        {state === "ended" && (
          <div className="text-center space-y-5 max-w-sm">
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto">
              <span className="text-3xl">🌿</span>
            </div>
            <div>
              <h2 className="text-white text-xl font-semibold">Consultation Complete</h2>
              <p className="text-white/60 text-sm mt-1">Thank you for consulting with Dr. Priya Sharma. Your prescription is being prepared.</p>
            </div>
            <div className="flex gap-2 justify-center">
              {[1,2,3,4,5].map((s) => (
                <button key={s} className="group">
                  <Star className="w-7 h-7 text-white/30 hover:fill-saffron hover:text-saffron transition-colors" />
                </button>
              ))}
            </div>
            <p className="text-white/50 text-xs">Rate your experience</p>
            <div className="flex flex-col gap-2">
              <Button onClick={() => navigate("/prescription")} className="gap-2">
                View Prescription <ArrowRight className="w-4 h-4" />
              </Button>
              <Button variant="ghost" onClick={() => navigate("/dashboard")} className="text-white/50 hover:text-white hover:bg-white/10">
                Back to Dashboard
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Controls (only during active call) */}
      {(state === "active" || state === "poor_network") && (
        <div className="flex items-center justify-center gap-4 p-4 border-t border-white/10">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMuted(!muted)}
            className={`w-12 h-12 rounded-full ${muted ? "bg-red-500 text-white hover:bg-red-600" : "bg-white/10 text-white hover:bg-white/20"}`}
          >
            {muted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setVideoOff(!videoOff)}
            className={`w-12 h-12 rounded-full ${videoOff ? "bg-red-500 text-white hover:bg-red-600" : "bg-white/10 text-white hover:bg-white/20"}`}
          >
            {videoOff ? <VideoOff className="w-5 h-5" /> : <Video className="w-5 h-5" />}
          </Button>
          <Button variant="ghost" size="icon" className="w-12 h-12 rounded-full bg-white/10 text-white hover:bg-white/20">
            <MessageSquare className="w-5 h-5" />
          </Button>
          <Button
            variant="destructive"
            size="icon"
            onClick={() => setState("ended")}
            className="w-12 h-12 rounded-full bg-red-500 hover:bg-red-600"
          >
            <Phone className="w-5 h-5 rotate-[135deg]" />
          </Button>
        </div>
      )}
    </div>
  )
}
