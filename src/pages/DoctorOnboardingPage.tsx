import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Progress } from "@/components/ui/progress"
import { Leaf, Upload, CircleCheck as CheckCircle, Clock, ChevronRight, ChevronLeft, User, FileText, MapPin, Stethoscope, Shield, X, CircleAlert as AlertCircle } from "lucide-react"
import { toast } from "sonner"

type OnboardStatus = "form" | "pending" | "approved" | "rejected"

const STEPS = [
  { id: 0, label: "Personal Info", icon: User },
  { id: 1, label: "Credentials", icon: Stethoscope },
  { id: 2, label: "Clinic Details", icon: MapPin },
  { id: 3, label: "Documents", icon: FileText },
  { id: 4, label: "Review", icon: Shield },
]

const SPECIALIZATIONS = [
  "General Ayurveda", "Panchakarma", "Dravyaguna", "Kayachikitsa",
  "Streeroga & Prasutitantra", "Kaumarabhritya", "Shalya Tantra",
  "Rasayana & Vajikarana", "Svasthavritta", "Lifestyle & Wellness",
]

interface UploadedFile {
  name: string
  type: string
  size: string
  status: "uploading" | "done" | "error"
}

export default function DoctorOnboardingPage() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [status, setStatus] = useState<OnboardStatus>("form")
  const [selectedSpecs, setSelectedSpecs] = useState<string[]>(["General Ayurveda"])
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([])
  const [dragging, setDragging] = useState(false)

  const [form, setForm] = useState({
    firstName: "", lastName: "", phone: "", email: "",
    regNumber: "", degree: "", university: "", experience: "",
    consultFee: "", languages: "",
    clinicName: "", clinicAddress: "", clinicCity: "", clinicState: "",
    bio: "",
  })

  const update = (key: string, value: string) => setForm((f) => ({ ...f, [key]: value }))

  const toggleSpec = (s: string) => {
    setSelectedSpecs((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
    )
  }

  const mockUpload = (name: string) => {
    const file: UploadedFile = { name, type: name.endsWith(".pdf") ? "pdf" : "image", size: "1.2 MB", status: "uploading" }
    setUploadedFiles((prev) => [...prev, file])
    setTimeout(() => {
      setUploadedFiles((prev) => prev.map((f) => f.name === name ? { ...f, status: "done" } : f))
    }, 1200)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragging(false)
    Array.from(e.dataTransfer.files).forEach((f) => mockUpload(f.name))
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    Array.from(e.target.files ?? []).forEach((f) => mockUpload(f.name))
  }

  const removeFile = (name: string) => setUploadedFiles((prev) => prev.filter((f) => f.name !== name))

  const submit = () => {
    toast.success("Application submitted! We'll review within 48 hours.")
    setStatus("pending")
  }

  if (status === "pending") {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
        <div className="max-w-md w-full text-center space-y-6">
          <div className="w-20 h-20 rounded-full bg-saffron/10 flex items-center justify-center mx-auto">
            <Clock className="w-9 h-9 text-saffron-foreground" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Application Under Review</h1>
            <p className="text-muted-foreground mt-2 text-sm">
              Our team is verifying your documents and credentials. This usually takes 24–48 hours.
            </p>
          </div>
          <Card>
            <CardContent className="p-5 space-y-3">
              {[
                { label: "Document Verification", done: true },
                { label: "License Validation", done: true },
                { label: "Background Check", done: false },
                { label: "Admin Approval", done: false },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${item.done ? "bg-primary" : "bg-muted border-2 border-border"}`}>
                    {item.done && <CheckCircle className="w-3.5 h-3.5 text-primary-foreground" />}
                  </div>
                  <span className={`text-sm ${item.done ? "text-foreground font-medium" : "text-muted-foreground"}`}>{item.label}</span>
                  {!item.done && <span className="ml-auto text-[10px] text-muted-foreground bg-muted px-2 py-0.5 rounded-full">Pending</span>}
                </div>
              ))}
            </CardContent>
          </Card>
          <p className="text-xs text-muted-foreground">Application ID: <span className="font-mono font-semibold">KH-DR-20250523-4821</span></p>
          <div className="flex gap-3">
            <Button variant="outline" className="flex-1" onClick={() => navigate("/")}>Back to Home</Button>
            <Button className="flex-1" onClick={() => setStatus("approved")}>Simulate Approval</Button>
          </div>
        </div>
      </div>
    )
  }

  if (status === "approved") {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
        <div className="max-w-md w-full text-center space-y-6">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
            <CheckCircle className="w-9 h-9 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-primary">Welcome to Krishna Herbal!</h1>
            <p className="text-muted-foreground mt-2 text-sm">Your profile is verified and you're ready to start consultations.</p>
          </div>
          <Card className="border-primary/30 bg-primary/5">
            <CardContent className="p-5 text-sm space-y-2">
              <div className="flex justify-between"><span className="text-muted-foreground">Doctor ID</span><span className="font-mono font-semibold">KH-DR-4821</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Status</span><Badge className="bg-primary/20 text-primary border-primary/30">Verified</Badge></div>
              <div className="flex justify-between"><span className="text-muted-foreground">First slot available</span><span className="font-medium">Tomorrow, 9:00 AM</span></div>
            </CardContent>
          </Card>
          <Button className="w-full gap-2" onClick={() => navigate("/doctor-portal")}>
            Go to Doctor Portal <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    )
  }

  if (status === "rejected") {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
        <div className="max-w-md w-full text-center space-y-6">
          <div className="w-20 h-20 rounded-full bg-destructive/10 flex items-center justify-center mx-auto">
            <AlertCircle className="w-9 h-9 text-destructive" />
          </div>
          <div>
            <h1 className="text-xl font-bold">Application Needs Revision</h1>
            <p className="text-muted-foreground mt-2 text-sm">Some documents require re-submission. Please review the comments below.</p>
          </div>
          <Card className="border-destructive/20">
            <CardContent className="p-5 space-y-3 text-sm text-left">
              <div className="flex items-start gap-2"><AlertCircle className="w-4 h-4 text-destructive shrink-0 mt-0.5" /><span>Medical registration certificate image is blurry. Please re-upload a clear copy.</span></div>
              <div className="flex items-start gap-2"><AlertCircle className="w-4 h-4 text-destructive shrink-0 mt-0.5" /><span>Degree certificate is from an unrecognized institution. Please provide AYUSH-approved qualification.</span></div>
            </CardContent>
          </Card>
          <div className="flex gap-3">
            <Button variant="outline" className="flex-1" onClick={() => navigate("/")}>Cancel</Button>
            <Button className="flex-1" onClick={() => { setStatus("form"); setStep(3) }}>Re-submit Documents</Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top bar */}
      <div className="border-b bg-card">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
              <Leaf className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-bold text-sm">Krishna Herbal</span>
            <span className="text-muted-foreground text-sm">· Doctor Onboarding</span>
          </div>
          <Button variant="ghost" size="sm" className="text-xs" onClick={() => navigate("/login")}>
            Already registered? Login
          </Button>
        </div>
      </div>

      <div className="flex-1 max-w-3xl mx-auto w-full px-4 py-8">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center gap-1 mb-4">
            {STEPS.map((s, i) => (
              <div key={s.id} className="flex items-center flex-1">
                <button
                  onClick={() => i < step && setStep(i)}
                  className={`flex items-center gap-1.5 text-xs font-medium transition-colors ${i < step ? "text-primary cursor-pointer" : i === step ? "text-foreground" : "text-muted-foreground cursor-default"}`}
                >
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${i < step ? "bg-primary text-primary-foreground" : i === step ? "bg-foreground text-background" : "bg-muted text-muted-foreground"}`}>
                    {i < step ? "✓" : i + 1}
                  </div>
                  <span className="hidden sm:block">{s.label}</span>
                </button>
                {i < STEPS.length - 1 && <div className={`flex-1 h-0.5 mx-2 ${i < step ? "bg-primary" : "bg-border"}`} />}
              </div>
            ))}
          </div>
          <Progress value={(step / (STEPS.length - 1)) * 100} className="h-1" />
        </div>

        {/* Step 0: Personal Info */}
        {step === 0 && (
          <Card>
            <CardContent className="p-6 space-y-5">
              <div>
                <h2 className="text-lg font-bold">Personal Information</h2>
                <p className="text-sm text-muted-foreground">Tell us about yourself</p>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label className="text-xs">First Name *</Label>
                  <Input placeholder="Dr. Priya" value={form.firstName} onChange={(e) => update("firstName", e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">Last Name *</Label>
                  <Input placeholder="Sharma" value={form.lastName} onChange={(e) => update("lastName", e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">Phone Number *</Label>
                  <Input placeholder="+91 98765 43210" value={form.phone} onChange={(e) => update("phone", e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">Email Address *</Label>
                  <Input type="email" placeholder="doctor@example.com" value={form.email} onChange={(e) => update("email", e.target.value)} />
                </div>
                <div className="col-span-2 space-y-1.5">
                  <Label className="text-xs">Languages Spoken</Label>
                  <Input placeholder="e.g. Hindi, English, Telugu" value={form.languages} onChange={(e) => update("languages", e.target.value)} />
                </div>
                <div className="col-span-2 space-y-1.5">
                  <Label className="text-xs">Short Bio</Label>
                  <Textarea placeholder="Briefly describe your expertise and approach to Ayurvedic care..." value={form.bio} onChange={(e) => update("bio", e.target.value)} className="min-h-20" />
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 1: Credentials */}
        {step === 1 && (
          <Card>
            <CardContent className="p-6 space-y-5">
              <div>
                <h2 className="text-lg font-bold">Medical Credentials</h2>
                <p className="text-sm text-muted-foreground">Your qualifications and specializations</p>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label className="text-xs">Degree *</Label>
                  <Input placeholder="e.g. BAMS, MD (Ayurveda)" value={form.degree} onChange={(e) => update("degree", e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">Medical Registration No. *</Label>
                  <Input placeholder="e.g. AYUSH-2024-KA-4821" value={form.regNumber} onChange={(e) => update("regNumber", e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">University / Institution</Label>
                  <Input placeholder="e.g. Gujarat Ayurved University" value={form.university} onChange={(e) => update("university", e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">Years of Experience *</Label>
                  <Input placeholder="e.g. 8" type="number" value={form.experience} onChange={(e) => update("experience", e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">Consultation Fee (₹) *</Label>
                  <Input placeholder="e.g. 499" type="number" value={form.consultFee} onChange={(e) => update("consultFee", e.target.value)} />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-xs">Specializations (select all that apply)</Label>
                <div className="flex flex-wrap gap-2">
                  {SPECIALIZATIONS.map((s) => (
                    <button
                      key={s}
                      onClick={() => toggleSpec(s)}
                      className={`text-xs px-3 py-1.5 rounded-full border font-medium transition-all ${selectedSpecs.includes(s) ? "bg-primary text-primary-foreground border-primary" : "bg-background border-border text-muted-foreground hover:border-primary/50"}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Clinic Details */}
        {step === 2 && (
          <Card>
            <CardContent className="p-6 space-y-5">
              <div>
                <h2 className="text-lg font-bold">Clinic / Practice Details</h2>
                <p className="text-sm text-muted-foreground">Where do you practice? (Optional for online-only doctors)</p>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="col-span-2 space-y-1.5">
                  <Label className="text-xs">Clinic / Hospital Name</Label>
                  <Input placeholder="e.g. Vaidya Wellness Centre" value={form.clinicName} onChange={(e) => update("clinicName", e.target.value)} />
                </div>
                <div className="col-span-2 space-y-1.5">
                  <Label className="text-xs">Address</Label>
                  <Textarea placeholder="Full clinic address..." value={form.clinicAddress} onChange={(e) => update("clinicAddress", e.target.value)} className="min-h-16" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">City</Label>
                  <Input placeholder="e.g. Bengaluru" value={form.clinicCity} onChange={(e) => update("clinicCity", e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">State</Label>
                  <Input placeholder="e.g. Karnataka" value={form.clinicState} onChange={(e) => update("clinicState", e.target.value)} />
                </div>
              </div>
              <div className="p-4 bg-muted/50 rounded-xl border text-sm space-y-1">
                <div className="font-medium">Consultation Modes</div>
                <p className="text-muted-foreground text-xs">You can configure your availability for Video, Voice, and Clinic visits after approval from the Doctor Portal.</p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Documents */}
        {step === 3 && (
          <Card>
            <CardContent className="p-6 space-y-5">
              <div>
                <h2 className="text-lg font-bold">Upload Documents</h2>
                <p className="text-sm text-muted-foreground">Required for AYUSH verification. Accepted formats: PDF, JPG, PNG (max 5MB each)</p>
              </div>

              <div className="space-y-3">
                {[
                  { label: "AYUSH Registration Certificate *", key: "reg" },
                  { label: "Degree / Qualification Certificate *", key: "degree" },
                  { label: "Identity Proof (Aadhar / Passport) *", key: "id" },
                  { label: "Clinic Registration (if applicable)", key: "clinic" },
                ].map((doc) => (
                  <div key={doc.key} className="flex items-center justify-between p-3 border rounded-lg bg-muted/30">
                    <div className="flex items-center gap-2 text-sm">
                      <FileText className="w-4 h-4 text-muted-foreground shrink-0" />
                      <span>{doc.label}</span>
                    </div>
                    <label className="cursor-pointer">
                      <input type="file" className="hidden" onChange={handleFileInput} accept=".pdf,.jpg,.jpeg,.png" />
                      <span className="text-xs text-primary border border-primary/30 rounded-md px-2.5 py-1 hover:bg-primary/5 transition-colors">Upload</span>
                    </label>
                  </div>
                ))}
              </div>

              {/* Drag and drop zone */}
              <div
                onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
                onDragLeave={() => setDragging(false)}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-xl p-8 text-center transition-all ${dragging ? "border-primary bg-primary/5" : "border-border bg-muted/20"}`}
              >
                <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm font-medium">Drag & drop files here</p>
                <p className="text-xs text-muted-foreground mt-1">or <label className="text-primary cursor-pointer hover:underline"><input type="file" multiple className="hidden" onChange={handleFileInput} />browse to upload</label></p>
              </div>

              {uploadedFiles.length > 0 && (
                <div className="space-y-2">
                  <div className="text-xs font-medium text-muted-foreground">Uploaded Files</div>
                  {uploadedFiles.map((f) => (
                    <div key={f.name} className="flex items-center gap-3 p-2.5 rounded-lg bg-muted/40 border">
                      <div className={`w-7 h-7 rounded-md flex items-center justify-center text-[10px] font-bold ${f.type === "pdf" ? "bg-red-100 text-red-600" : "bg-blue-100 text-blue-600"}`}>
                        {f.type === "pdf" ? "PDF" : "IMG"}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-medium truncate">{f.name}</div>
                        <div className="text-[10px] text-muted-foreground">{f.size}</div>
                      </div>
                      {f.status === "uploading" ? (
                        <div className="text-xs text-muted-foreground animate-pulse">Uploading...</div>
                      ) : (
                        <CheckCircle className="w-4 h-4 text-primary" />
                      )}
                      <button onClick={() => removeFile(f.name)} className="text-muted-foreground hover:text-destructive transition-colors ml-1">
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Step 4: Review */}
        {step === 4 && (
          <Card>
            <CardContent className="p-6 space-y-5">
              <div>
                <h2 className="text-lg font-bold">Review & Submit</h2>
                <p className="text-sm text-muted-foreground">Review your information before submitting for approval</p>
              </div>

              <div className="space-y-4">
                <div className="p-4 bg-muted/40 rounded-xl border">
                  <div className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">Personal Info</div>
                  <div className="grid sm:grid-cols-2 gap-2 text-sm">
                    <div><span className="text-muted-foreground">Name: </span><span className="font-medium">{form.firstName || "Dr. Priya"} {form.lastName || "Sharma"}</span></div>
                    <div><span className="text-muted-foreground">Phone: </span><span className="font-medium">{form.phone || "+91 98765 43210"}</span></div>
                    <div><span className="text-muted-foreground">Email: </span><span className="font-medium">{form.email || "priya@example.com"}</span></div>
                    <div><span className="text-muted-foreground">Languages: </span><span className="font-medium">{form.languages || "Hindi, English"}</span></div>
                  </div>
                </div>

                <div className="p-4 bg-muted/40 rounded-xl border">
                  <div className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">Credentials</div>
                  <div className="grid sm:grid-cols-2 gap-2 text-sm">
                    <div><span className="text-muted-foreground">Degree: </span><span className="font-medium">{form.degree || "BAMS, MD (Ayurveda)"}</span></div>
                    <div><span className="text-muted-foreground">Reg. No: </span><span className="font-medium">{form.regNumber || "AYUSH-2024-KA-4821"}</span></div>
                    <div><span className="text-muted-foreground">Experience: </span><span className="font-medium">{form.experience || "8"} years</span></div>
                    <div><span className="text-muted-foreground">Fee: </span><span className="font-medium">₹{form.consultFee || "499"}</span></div>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {selectedSpecs.map((s) => <Badge key={s} variant="outline" className="text-[10px]">{s}</Badge>)}
                  </div>
                </div>

                <div className="p-4 bg-muted/40 rounded-xl border">
                  <div className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">Clinic</div>
                  <div className="text-sm">{form.clinicName || "Vaidya Wellness Centre"} • {form.clinicCity || "Bengaluru"}, {form.clinicState || "Karnataka"}</div>
                </div>

                <div className="p-4 bg-muted/40 rounded-xl border">
                  <div className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">Documents</div>
                  <div className="text-sm">
                    {uploadedFiles.length > 0 ? (
                      <span>{uploadedFiles.length} file(s) uploaded</span>
                    ) : (
                      <span className="text-muted-foreground">Using sample documents for demo</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-3 bg-primary/5 rounded-xl border border-primary/20 text-xs text-muted-foreground">
                <Shield className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>By submitting, you agree to Krishna Herbal's Terms of Service, Privacy Policy, and the AYUSH telemedicine guidelines for registered practitioners.</span>
              </div>

              <div className="flex gap-3 pt-2">
                <Button variant="outline" className="flex-1" onClick={() => setStatus("rejected")}>Simulate Rejection</Button>
                <Button className="flex-1 gap-2" onClick={submit}>
                  Submit Application <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Navigation */}
        <div className="flex items-center justify-between mt-6">
          <Button variant="outline" onClick={() => step > 0 ? setStep(step - 1) : navigate("/")} className="gap-2">
            <ChevronLeft className="w-4 h-4" /> {step === 0 ? "Back to Home" : "Previous"}
          </Button>
          {step < STEPS.length - 1 && (
            <Button onClick={() => setStep(step + 1)} className="gap-2">
              Continue <ChevronRight className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
