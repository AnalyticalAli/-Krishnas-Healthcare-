import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"
import { Leaf, ArrowLeft, RefreshCw } from "lucide-react"

export default function OtpPage() {
  const navigate = useNavigate()
  const [otp, setOtp] = useState("")
  const [resent, setResent] = useState(false)

  const handleVerify = () => {
    if (otp.length === 6) {
      navigate("/lifestyle-profile")
    }
  }

  const handleResend = () => {
    setResent(true)
    setTimeout(() => setResent(false), 30000)
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="w-full max-w-sm space-y-8">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Leaf className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-bold">Krishna Herbal</span>
        </Link>

        <div className="space-y-2">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
            <span className="text-3xl">📱</span>
          </div>
          <h1 className="text-2xl font-bold">Verify your number</h1>
          <p className="text-muted-foreground text-sm">
            We've sent a 6-digit code to <span className="font-medium text-foreground">+91 98XXX XXXXX</span>
          </p>
        </div>

        <div className="space-y-6">
          <div className="flex justify-center">
            <InputOTP maxLength={6} value={otp} onChange={setOtp}>
              <InputOTPGroup>
                <InputOTPSlot index={0} />
                <InputOTPSlot index={1} />
                <InputOTPSlot index={2} />
                <InputOTPSlot index={3} />
                <InputOTPSlot index={4} />
                <InputOTPSlot index={5} />
              </InputOTPGroup>
            </InputOTP>
          </div>

          <Button className="w-full h-11" onClick={handleVerify} disabled={otp.length < 6}>
            Verify & Continue
          </Button>

          <div className="text-center">
            {resent ? (
              <p className="text-sm text-primary">Code resent! Check your messages.</p>
            ) : (
              <button onClick={handleResend} className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1.5 mx-auto">
                <RefreshCw className="w-3 h-3" /> Resend OTP in 30s
              </button>
            )}
          </div>

          <button onClick={() => navigate(-1)} className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mx-auto">
            <ArrowLeft className="w-3.5 h-3.5" /> Change number
          </button>
        </div>

        <p className="text-center text-xs text-muted-foreground">
          Having trouble? <span className="text-primary underline cursor-pointer">Contact Support</span>
        </p>
      </div>
    </div>
  )
}
