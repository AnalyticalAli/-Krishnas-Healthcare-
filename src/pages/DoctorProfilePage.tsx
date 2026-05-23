import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { Star, CircleCheck as CheckCircle, Video, Phone, MapPin, Clock, Award, BookOpen, Languages, ArrowRight, ThumbsUp } from "lucide-react"

const REVIEWS = [
  { name: "Priya M.", rating: 5, text: "Dr. Sharma was incredibly thorough. She asked the right questions and gave me a clear, actionable plan.", date: "2 weeks ago" },
  { name: "Kiran R.", rating: 5, text: "Finally a doctor who listens! The consultation was unhurried and her prescription is already showing results.", date: "1 month ago" },
  { name: "Anita S.", rating: 4, text: "Very knowledgeable. The lifestyle recommendations were practical and easy to follow.", date: "1 month ago" },
]

export default function DoctorProfilePage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar variant="landing" />

      <main className="flex-1 mx-auto max-w-4xl w-full px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row gap-5 items-start">
              <Avatar className="w-24 h-24 shrink-0">
                <AvatarFallback className="bg-primary/10 text-primary font-bold text-2xl">PS</AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-2">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h1 className="text-xl font-bold">Dr. Priya Sharma</h1>
                    <CheckCircle className="w-4 h-4 text-primary" />
                    <Badge className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/10 text-xs">BAMS, MD (Ayurveda)</Badge>
                  </div>
                  <p className="text-muted-foreground text-sm mt-1">Ayurvedic Physician • 12 years experience</p>
                  <p className="text-xs text-muted-foreground mt-0.5">Specialises in Diabetes, Metabolic Disorders, Weight Management, Digestive Health</p>
                </div>

                <div className="flex items-center gap-4 flex-wrap text-sm">
                  <span className="flex items-center gap-1 font-medium">
                    <Star className="w-4 h-4 fill-saffron text-saffron" /> 4.9 <span className="font-normal text-muted-foreground">(842 reviews)</span>
                  </span>
                  <span className="flex items-center gap-1 text-muted-foreground"><ThumbsUp className="w-3.5 h-3.5" /> 98% recommend</span>
                  <span className="flex items-center gap-1 text-muted-foreground"><Clock className="w-3.5 h-3.5" /> Responds in ~20 mins</span>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  <Badge variant="outline" className="text-xs gap-1"><Languages className="w-3 h-3" /> Hindi, English</Badge>
                  <Badge variant="outline" className="text-xs gap-1"><MapPin className="w-3 h-3" /> Bengaluru</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="md:col-span-2">
            <Tabs defaultValue="about">
              <TabsList className="w-full mb-4">
                <TabsTrigger value="about" className="flex-1">About</TabsTrigger>
                <TabsTrigger value="reviews" className="flex-1">Reviews (842)</TabsTrigger>
                <TabsTrigger value="clinic" className="flex-1">Clinic</TabsTrigger>
              </TabsList>

              <TabsContent value="about" className="space-y-5">
                <Card>
                  <CardContent className="p-5">
                    <h3 className="font-semibold mb-3">About Dr. Priya Sharma</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Dr. Priya Sharma is a highly experienced Ayurvedic physician with over 12 years of clinical practice. She completed her BAMS from KMC Manipal and her MD in Ayurveda from Gujarat Ayurved University. She specialises in treating metabolic and lifestyle disorders including diabetes, obesity, and digestive conditions using authentic Ayurvedic protocols.
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed mt-3">
                      Her approach combines traditional Nadi Pariksha (pulse diagnosis) with modern diagnostic understanding, allowing her to create deeply personalised treatment plans that address root causes rather than just symptoms.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-5">
                    <h3 className="font-semibold mb-3 flex items-center gap-2"><Award className="w-4 h-4 text-primary" /> Education & Qualifications</h3>
                    <div className="space-y-3 text-sm">
                      {[
                        { degree: "MD (Ayurveda)", inst: "Gujarat Ayurved University", year: "2016" },
                        { degree: "BAMS", inst: "KMC Manipal", year: "2012" },
                        { degree: "PG Diploma in Panchakarma", inst: "CCRYN", year: "2017" },
                      ].map((e) => (
                        <div key={e.degree} className="flex gap-3">
                          <div className="w-2 h-2 rounded-full bg-primary mt-1.5 shrink-0" />
                          <div>
                            <div className="font-medium">{e.degree}</div>
                            <div className="text-muted-foreground">{e.inst} • {e.year}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-5">
                    <h3 className="font-semibold mb-3 flex items-center gap-2"><BookOpen className="w-4 h-4 text-primary" /> Specialisations</h3>
                    <div className="flex flex-wrap gap-2">
                      {["Diabetes Management", "Obesity & Weight Loss", "PCOS Treatment", "Digestive Disorders", "Liver Disorders", "Ayurvedic Nutrition", "Panchakarma", "Stress Management"].map((s) => (
                        <Badge key={s} variant="outline" className="text-xs">{s}</Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="reviews" className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-muted/30 rounded-xl">
                  <div className="text-center">
                    <div className="text-4xl font-bold">4.9</div>
                    <div className="flex gap-0.5 justify-center my-1">
                      {[1,2,3,4,5].map((s) => <Star key={s} className="w-3.5 h-3.5 fill-saffron text-saffron" />)}
                    </div>
                    <div className="text-xs text-muted-foreground">842 reviews</div>
                  </div>
                  <Separator orientation="vertical" className="h-16" />
                  <div className="flex-1 space-y-1">
                    {[5,4,3,2,1].map((r) => (
                      <div key={r} className="flex items-center gap-2 text-xs">
                        <span>{r}★</span>
                        <div className="flex-1 h-1.5 rounded-full bg-border overflow-hidden">
                          <div className="h-full bg-saffron rounded-full" style={{ width: `${[88, 8, 3, 1, 0][5 - r]}%` }} />
                        </div>
                        <span className="text-muted-foreground w-6">{[88, 8, 3, 1, 0][5 - r]}%</span>
                      </div>
                    ))}
                  </div>
                </div>

                {REVIEWS.map((r) => (
                  <Card key={r.name}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Avatar size="sm">
                            <AvatarFallback className="bg-primary/10 text-primary text-xs">{r.name.slice(0, 2)}</AvatarFallback>
                          </Avatar>
                          <span className="text-sm font-medium">{r.name}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          {Array.from({ length: r.rating }).map((_, i) => (
                            <Star key={i} className="w-3 h-3 fill-saffron text-saffron" />
                          ))}
                          <span className="text-xs text-muted-foreground ml-1">{r.date}</span>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">{r.text}</p>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="clinic" className="space-y-4">
                <Card>
                  <CardContent className="p-5">
                    <h3 className="font-semibold mb-3">Krishna Herbal Wellness Center</h3>
                    <div className="space-y-3 text-sm text-muted-foreground">
                      <div className="flex items-start gap-2"><MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" /> 24, Indiranagar, Bengaluru — 560038</div>
                      <div className="flex items-center gap-2"><Clock className="w-4 h-4 text-primary" /> Mon–Sat: 9:00 AM – 6:00 PM</div>
                    </div>
                    <div className="mt-4 h-32 bg-muted rounded-lg flex items-center justify-center text-muted-foreground text-sm">
                      📍 Map Preview
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Booking Sidebar */}
          <div className="space-y-4">
            <Card className="sticky top-20">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Book Consultation</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { icon: Video, label: "Video Consult", price: "₹499", badge: "Popular" },
                  { icon: Phone, label: "Voice Consult", price: "₹299", badge: "" },
                  { icon: MapPin, label: "Clinic Visit", price: "₹599", badge: "" },
                ].map((type) => (
                  <button
                    key={type.label}
                    onClick={() => navigate("/consultation-type")}
                    className="w-full flex items-center justify-between p-3 rounded-lg border hover:border-primary hover:bg-primary/5 transition-all group"
                  >
                    <div className="flex items-center gap-2.5">
                      <type.icon className="w-4 h-4 text-muted-foreground group-hover:text-primary" />
                      <span className="text-sm font-medium">{type.label}</span>
                      {type.badge && <Badge className="bg-saffron text-saffron-foreground border-0 text-[9px] px-1.5">{type.badge}</Badge>}
                    </div>
                    <span className="text-sm font-semibold text-primary">{type.price}</span>
                  </button>
                ))}

                <Button className="w-full gap-2 mt-2" onClick={() => navigate("/consultation-type")}>
                  Book Now <ArrowRight className="w-4 h-4" />
                </Button>

                <div className="flex items-center gap-1.5 justify-center text-xs text-muted-foreground pt-1">
                  <Clock className="w-3 h-3" /> Next available: Today, 4:30 PM
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
