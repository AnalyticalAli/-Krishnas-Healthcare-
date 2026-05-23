import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import Navbar from "@/components/Navbar"
import StepIndicator from "@/components/StepIndicator"
import { Upload, X, FileText, Image, CircleCheck as CheckCircle, ArrowRight, CircleAlert as AlertCircle, Plus } from "lucide-react"

const STEPS = [{ label: "Type" }, { label: "Doctor" }, { label: "Slot" }, { label: "Intake" }, { label: "Payment" }]

interface UploadedFile {
  name: string
  size: string
  type: "pdf" | "image"
  status: "uploading" | "done" | "error"
}

export default function MedicalIntakePage() {
  const navigate = useNavigate()
  const [symptoms, setSymptoms] = useState("")
  const [medicines, setMedicines] = useState("")
  const [notes, setNotes] = useState("")
  const [duration, setDuration] = useState("")
  const [files, setFiles] = useState<UploadedFile[]>([])
  const [dragging, setDragging] = useState(false)

  const addMockFile = () => {
    const mockFiles: UploadedFile[] = [
      { name: "blood_report_jan2025.pdf", size: "1.2 MB", type: "pdf", status: "done" },
      { name: "prescription_last.jpg", size: "340 KB", type: "image", status: "done" },
    ]
    setFiles(mockFiles.slice(0, 2 - files.length < 0 ? 0 : 2 - files.length))
  }

  const removeFile = (name: string) => {
    setFiles(files.filter((f) => f.name !== name))
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar variant="landing" />

      <main className="flex-1 mx-auto max-w-2xl w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <StepIndicator steps={STEPS} currentStep={3} />
        </div>

        <div className="space-y-2 mb-8">
          <h1 className="text-2xl font-bold">Help your doctor understand you</h1>
          <p className="text-muted-foreground text-sm">Sharing context before the consultation helps your doctor prepare and makes your session more effective.</p>
        </div>

        <div className="space-y-6">
          {/* Symptoms */}
          <Card>
            <CardContent className="p-5 space-y-3">
              <div className="flex items-center justify-between">
                <Label className="text-sm font-semibold">What symptoms are you experiencing?</Label>
                <Badge variant="outline" className="text-xs">Required</Badge>
              </div>
              <Textarea
                placeholder="Describe your main symptoms, when they started, what makes them better or worse..."
                className="min-h-[100px] resize-none text-sm"
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">{symptoms.length}/500 characters</p>
            </CardContent>
          </Card>

          {/* Duration */}
          <Card>
            <CardContent className="p-5 space-y-3">
              <Label className="text-sm font-semibold">How long have you had these symptoms?</Label>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                {["< 1 week", "1–4 weeks", "1–3 months", "3–12 months", "1+ year"].map((d) => (
                  <button
                    key={d}
                    onClick={() => setDuration(d)}
                    className={`px-3 py-2 text-xs rounded-lg border transition-all ${
                      duration === d ? "bg-primary border-primary text-primary-foreground" : "bg-card border-border hover:border-primary/40"
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Current Medicines */}
          <Card>
            <CardContent className="p-5 space-y-3">
              <Label className="text-sm font-semibold">Current medications or supplements</Label>
              <p className="text-xs text-muted-foreground">Include any allopathic, Ayurvedic, or herbal medicines you're currently taking.</p>
              <Textarea
                placeholder="e.g. Metformin 500mg twice daily, Ashwagandha capsules, Vitamin D3..."
                className="min-h-[80px] resize-none text-sm"
                value={medicines}
                onChange={(e) => setMedicines(e.target.value)}
              />
            </CardContent>
          </Card>

          {/* File Upload */}
          <Card>
            <CardContent className="p-5 space-y-4">
              <div>
                <Label className="text-sm font-semibold">Upload Medical Reports</Label>
                <p className="text-xs text-muted-foreground mt-0.5">Blood reports, previous prescriptions, test results — anything that helps your doctor.</p>
              </div>

              <div
                onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
                onDragLeave={() => setDragging(false)}
                onDrop={(e) => { e.preventDefault(); setDragging(false); addMockFile() }}
                className={`border-2 border-dashed rounded-xl p-6 text-center transition-all cursor-pointer ${
                  dragging ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"
                }`}
                onClick={addMockFile}
              >
                <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm font-medium">Drag & drop or click to upload</p>
                <p className="text-xs text-muted-foreground mt-1">PDF, JPG, PNG — Max 10MB per file</p>
              </div>

              {/* Uploaded Files */}
              {files.length > 0 && (
                <div className="space-y-2">
                  {files.map((file) => (
                    <div key={file.name} className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                      <div className="w-8 h-8 rounded bg-card flex items-center justify-center border">
                        {file.type === "pdf" ? (
                          <FileText className="w-4 h-4 text-red-500" />
                        ) : (
                          <Image className="w-4 h-4 text-blue-500" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-medium truncate">{file.name}</div>
                        <div className="text-[10px] text-muted-foreground">{file.size}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        {file.status === "done" && <CheckCircle className="w-4 h-4 text-primary" />}
                        {file.status === "error" && <AlertCircle className="w-4 h-4 text-destructive" />}
                        <button onClick={() => removeFile(file.name)} className="text-muted-foreground hover:text-destructive transition-colors">
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                  <button onClick={addMockFile} className="flex items-center gap-1.5 text-xs text-primary hover:underline">
                    <Plus className="w-3 h-3" /> Add more files
                  </button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Additional Notes */}
          <Card>
            <CardContent className="p-5 space-y-3">
              <Label className="text-sm font-semibold">Anything else to share? <span className="font-normal text-muted-foreground">(Optional)</span></Label>
              <Textarea
                placeholder="Family history, specific concerns, questions you want to ask, or any other context..."
                className="min-h-[80px] resize-none text-sm"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </CardContent>
          </Card>
        </div>

        <Button
          className="w-full h-12 gap-2 mt-8 text-base"
          disabled={!symptoms.trim()}
          onClick={() => navigate("/payment")}
        >
          Proceed to Payment <ArrowRight className="w-5 h-5" />
        </Button>

        <p className="text-center text-xs text-muted-foreground mt-4">
          Your medical information is private and only visible to your doctor.
        </p>
      </main>
    </div>
  )
}
