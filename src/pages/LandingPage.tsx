import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { Leaf, Video, Phone, MapPin, Star, ChevronRight, Shield, Clock, Heart, Zap, CircleCheck as CheckCircle, Users, ArrowRight, MessageCircle, Calendar } from "lucide-react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const CONCERNS = [
  { label: "Diabetes", icon: "🩸", color: "bg-red-50 border-red-100 text-red-700" },
  { label: "Weight Loss", icon: "⚖️", color: "bg-amber-50 border-amber-100 text-amber-700" },
  { label: "Hair Fall", icon: "🌿", color: "bg-emerald-50 border-emerald-100 text-emerald-700" },
  { label: "Digestion", icon: "🫁", color: "bg-orange-50 border-orange-100 text-orange-700" },
  { label: "Stress & Anxiety", icon: "🧘", color: "bg-blue-50 border-blue-100 text-blue-700" },
  { label: "Skin Problems", icon: "✨", color: "bg-pink-50 border-pink-100 text-pink-700" },
  { label: "Joint Pain", icon: "🦴", color: "bg-purple-50 border-purple-100 text-purple-700" },
  { label: "Sleep Issues", icon: "🌙", color: "bg-indigo-50 border-indigo-100 text-indigo-700" },
]

const DOCTORS = [
  { name: "Dr. Priya Sharma", spec: "Ayurvedic Physician", exp: "12 yrs", rating: 4.9, reviews: 842, consults: "₹499", lang: "Hindi, English" },
  { name: "Dr. Rajan Nair", spec: "Panchakarma Expert", exp: "18 yrs", rating: 4.8, reviews: 1204, consults: "₹699", lang: "Malayalam, English" },
  { name: "Dr. Ananya Iyer", spec: "Lifestyle & Wellness", exp: "8 yrs", rating: 4.9, reviews: 567, consults: "₹399", lang: "Tamil, English" },
]

const CONSULT_TYPES = [
  { icon: Video, title: "Video Consult", desc: "Face-to-face with doctor from home", price: "₹399", badge: "Most Popular" },
  { icon: Phone, title: "Voice Call", desc: "Voice consultation, comfortable & private", price: "₹299", badge: "" },
  { icon: MessageCircle, title: "Direct Call", desc: "Doctor calls you at scheduled time", price: "₹199", badge: "" },
  { icon: MapPin, title: "Clinic Visit", desc: "In-person at our wellness centers", price: "₹599", badge: "Recommended" },
]

const HOW_IT_WORKS = [
  { step: "1", title: "Share Your Concern", desc: "Tell us what's bothering you — we guide the rest." },
  { step: "2", title: "Match with Doctor", desc: "Our system matches you with the right Ayurvedic expert." },
  { step: "3", title: "Consult & Heal", desc: "Have your consultation and receive a detailed prescription." },
  { step: "4", title: "Ongoing Wellness", desc: "Follow your personalized wellness plan with reminders." },
]

const TESTIMONIALS = [
  { name: "Meera R.", city: "Bengaluru", text: "Finally found a platform that takes Ayurveda seriously. The doctor was incredibly thorough and my digestion issues resolved in 3 weeks.", rating: 5 },
  { name: "Suresh K.", city: "Chennai", text: "Booked a video consult during my lunch break. The whole experience was seamless and the prescription arrived instantly. Highly recommend.", rating: 5 },
  { name: "Divya M.", city: "Mumbai", text: "The lifestyle profiling is brilliant. The doctor already knew my patterns before I explained — saved so much time and felt genuinely cared for.", rating: 5 },
]

const FAQS = [
  { q: "Is this real Ayurvedic treatment or just supplements?", a: "Our consultations are with qualified BAMS-certified Ayurvedic doctors. You receive a full prescription including herbal formulations, dietary changes, and lifestyle recommendations." },
  { q: "How long does a video consultation take?", a: "Standard video consultations are 20-30 minutes. Follow-up sessions are 15 minutes. We ensure enough time for a thorough discussion." },
  { q: "Can I consult for chronic conditions like diabetes?", a: "Yes. We have specialized doctors for diabetes, PCOS, thyroid disorders, and other chronic conditions with holistic Ayurvedic management protocols." },
  { q: "What if I'm not satisfied with the consultation?", a: "We offer a satisfaction guarantee. If you feel the consultation wasn't helpful, reach out to us and we'll arrange a free follow-up or refund." },
  { q: "Are prescriptions legally valid?", a: "Yes. All prescriptions are digitally signed by registered Ayurvedic practitioners and are legally valid." },
]

export default function LandingPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar variant="landing" />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-saffron/5" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/10 gap-1.5">
                <Leaf className="w-3 h-3" /> Ayurvedic Telemedicine Platform
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-tight">
                Ancient Healing,
                <span className="text-primary block">Modern Care.</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-md">
                Connect with certified Ayurvedic doctors for personalized wellness journeys. Video, voice, or clinic — healing on your terms.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button size="lg" onClick={() => navigate("/consult")} className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
                  <Heart className="w-4 h-4" /> Consult by Concern
                </Button>
                <Button size="lg" variant="outline" onClick={() => navigate("/find-doctor")} className="gap-2">
                  <Users className="w-4 h-4" /> Find a Doctor
                </Button>
              </div>
              <div className="flex items-center gap-6 pt-2">
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground">50K+</div>
                  <div className="text-xs text-muted-foreground">Patients Healed</div>
                </div>
                <Separator orientation="vertical" className="h-10" />
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground">200+</div>
                  <div className="text-xs text-muted-foreground">Doctors</div>
                </div>
                <Separator orientation="vertical" className="h-10" />
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground">4.9★</div>
                  <div className="text-xs text-muted-foreground">Avg Rating</div>
                </div>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="relative flex justify-center">
              <div className="relative w-full max-w-sm">
                {/* Floating card */}
                <div className="bg-card border rounded-2xl p-5 shadow-lg space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-xl">👨‍⚕️</span>
                    </div>
                    <div>
                      <div className="font-semibold text-sm">Dr. Priya Sharma</div>
                      <div className="text-xs text-muted-foreground">Ayurvedic Physician • 12 yrs exp</div>
                      <div className="flex items-center gap-1 mt-0.5">
                        <Star className="w-3 h-3 fill-saffron text-saffron" />
                        <span className="text-xs font-medium">4.9</span>
                        <span className="text-xs text-muted-foreground">(842 reviews)</span>
                      </div>
                    </div>
                  </div>
                  <Separator />
                  <div className="grid grid-cols-2 gap-2">
                    <div className="text-center p-3 rounded-lg bg-primary/5">
                      <Video className="w-4 h-4 text-primary mx-auto mb-1" />
                      <div className="text-xs font-medium">Video</div>
                      <div className="text-xs text-muted-foreground">₹499</div>
                    </div>
                    <div className="text-center p-3 rounded-lg bg-secondary">
                      <Phone className="w-4 h-4 text-foreground mx-auto mb-1" />
                      <div className="text-xs font-medium">Voice</div>
                      <div className="text-xs text-muted-foreground">₹299</div>
                    </div>
                  </div>
                  <Button className="w-full" size="sm" onClick={() => navigate("/consultation-type")}>
                    Book Consultation <ArrowRight className="w-3 h-3 ml-1" />
                  </Button>
                </div>

                {/* Badges */}
                <div className="absolute -top-3 -right-3 bg-card border rounded-xl px-3 py-1.5 shadow-md text-xs font-medium flex items-center gap-1.5">
                  <CheckCircle className="w-3.5 h-3.5 text-primary" /> Next slot in 15 min
                </div>
                <div className="absolute -bottom-3 -left-3 bg-card border rounded-xl px-3 py-1.5 shadow-md text-xs font-medium flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-primary" /> AYUSH Certified
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Banner */}
      <section className="bg-primary/5 border-y">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-12">
            {[
              { icon: Shield, text: "AYUSH Certified Doctors" },
              { icon: Clock, text: "Consultations in 30 mins" },
              { icon: Zap, text: "Instant Digital Prescription" },
              { icon: Heart, text: "Satisfaction Guaranteed" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-sm font-medium text-foreground">
                <Icon className="w-4 h-4 text-primary" />
                {text}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Consult by Concern */}
      <section className="py-16 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-10">
          <Badge variant="outline" className="mb-3">Treatment Categories</Badge>
          <h2 className="text-3xl font-bold tracking-tight mb-3">What Brings You Here?</h2>
          <p className="text-muted-foreground max-w-md mx-auto">Choose your concern and get matched with the right specialist in minutes.</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {CONCERNS.map((concern) => (
            <button
              key={concern.label}
              onClick={() => navigate(`/consult?concern=${encodeURIComponent(concern.label)}`)}
              className={`${concern.color} border rounded-xl p-4 flex flex-col items-center gap-2 hover:shadow-md transition-all hover:-translate-y-0.5 group`}
            >
              <span className="text-3xl">{concern.icon}</span>
              <span className="text-sm font-medium">{concern.label}</span>
              <ChevronRight className="w-3 h-3 opacity-50 group-hover:opacity-100 transition-opacity" />
            </button>
          ))}
        </div>
        <div className="text-center mt-6">
          <Button variant="outline" onClick={() => navigate("/consult")} className="gap-2">
            View All Concerns <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-3">How It Works</Badge>
            <h2 className="text-3xl font-bold tracking-tight">Healing in 4 Simple Steps</h2>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {HOW_IT_WORKS.map((item, index) => (
              <div key={item.step} className="relative text-center space-y-3 p-6">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto border-2 border-primary/20">
                  <span className="text-xl font-bold text-primary">{item.step}</span>
                </div>
                {index < 3 && (
                  <div className="hidden md:block absolute top-9 right-0 w-1/2 h-px bg-primary/20" style={{ left: "75%", width: "50%" }} />
                )}
                <h3 className="font-semibold">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button size="lg" onClick={() => navigate("/consult")} className="gap-2">
              Start Your Journey <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Consultation Types */}
      <section className="py-16 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-10">
          <Badge variant="outline" className="mb-3">Consultation Modes</Badge>
          <h2 className="text-3xl font-bold tracking-tight mb-3">Consult Your Way</h2>
          <p className="text-muted-foreground">Choose the consultation format that suits your comfort.</p>
        </div>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
          {CONSULT_TYPES.map((type) => (
            <Card key={type.title} className="relative hover:shadow-md transition-all hover:-translate-y-1 cursor-pointer group" onClick={() => navigate("/consultation-type")}>
              {type.badge && (
                <div className="absolute -top-2 left-4">
                  <Badge className="bg-saffron text-saffron-foreground border-0 text-[10px]">{type.badge}</Badge>
                </div>
              )}
              <CardHeader className="pb-2">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-2 group-hover:bg-primary/20 transition-colors">
                  <type.icon className="w-5 h-5 text-primary" />
                </div>
                <CardTitle className="text-base">{type.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">{type.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-primary">Starting {type.price}</span>
                  <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Featured Doctors */}
      <section className="py-16 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <Badge variant="outline" className="mb-3">Our Doctors</Badge>
              <h2 className="text-3xl font-bold tracking-tight">Meet Our Specialists</h2>
            </div>
            <Button variant="outline" onClick={() => navigate("/find-doctor")} className="hidden sm:flex gap-2">
              View All <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
            {DOCTORS.map((doc) => (
              <Card key={doc.name} className="hover:shadow-md transition-all group cursor-pointer" onClick={() => navigate("/doctor/1")}>
                <CardContent className="p-5">
                  <div className="flex items-start gap-4">
                    <Avatar size="lg">
                      <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                        {doc.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-sm truncate">{doc.name}</h3>
                      <p className="text-xs text-muted-foreground">{doc.spec}</p>
                      <p className="text-xs text-muted-foreground">{doc.exp} experience</p>
                      <div className="flex items-center gap-1 mt-1">
                        <Star className="w-3 h-3 fill-saffron text-saffron" />
                        <span className="text-xs font-medium">{doc.rating}</span>
                        <span className="text-xs text-muted-foreground">({doc.reviews})</span>
                      </div>
                    </div>
                  </div>
                  <Separator className="my-3" />
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs text-muted-foreground">From </span>
                      <span className="font-semibold text-primary">{doc.consults}</span>
                      <div className="text-[10px] text-muted-foreground mt-0.5">{doc.lang}</div>
                    </div>
                    <Button size="sm" variant="outline" className="group-hover:bg-primary group-hover:text-primary-foreground transition-colors" onClick={(e) => { e.stopPropagation(); navigate("/consultation-type") }}>
                      Book
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Wellness Plans Banner */}
      <section className="py-16 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="bg-gradient-to-br from-primary/10 via-background to-saffron/10 rounded-3xl border p-8 md:p-12 text-center space-y-6">
          <Badge className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/10">
            <Leaf className="w-3 h-3 mr-1" /> Wellness Plans
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Ongoing Care, Not Just One Consultation
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Our care plans include multiple consultations, dietary guidance, and personalised lifestyle recommendations over weeks.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            {["Diabetes Care", "Weight Management", "Stress Relief", "Family Wellness"].map((plan) => (
              <Badge key={plan} variant="outline" className="px-4 py-1.5 text-sm">{plan}</Badge>
            ))}
          </div>
          <Button size="lg" onClick={() => navigate("/plans")} className="gap-2">
            Explore Care Plans <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <Badge variant="outline" className="mb-3">Testimonials</Badge>
            <h2 className="text-3xl font-bold tracking-tight">Patients Love Krishna Herbal</h2>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t) => (
              <Card key={t.name} className="bg-card">
                <CardContent className="p-5 space-y-4">
                  <div className="flex gap-1">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-saffron text-saffron" />
                    ))}
                  </div>
                  <p className="text-sm text-foreground leading-relaxed">"{t.text}"</p>
                  <div className="flex items-center gap-2">
                    <Avatar size="sm">
                      <AvatarFallback className="bg-primary/10 text-primary text-xs">
                        {t.name.split(" ").map(n => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="text-xs font-medium">{t.name}</div>
                      <div className="text-xs text-muted-foreground">{t.city}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-10">
          <Badge variant="outline" className="mb-3">FAQ</Badge>
          <h2 className="text-3xl font-bold tracking-tight">Common Questions</h2>
        </div>
        <Accordion type="single" collapsible className="space-y-2">
          {FAQS.map((faq, i) => (
            <AccordionItem key={i} value={`faq-${i}`} className="border rounded-lg px-4">
              <AccordionTrigger className="text-sm font-medium text-left hover:no-underline py-4">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground pb-4">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-primary">
        <div className="mx-auto max-w-4xl px-4 text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground">
            Ready to Start Your Healing Journey?
          </h2>
          <p className="text-primary-foreground/80 text-lg">
            Join 50,000+ patients who found balance and wellness through Ayurveda.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button size="lg" variant="secondary" onClick={() => navigate("/consult")} className="gap-2">
              <Heart className="w-4 h-4" /> Book a Consultation
            </Button>
            <Button size="lg" variant="outline" onClick={() => navigate("/find-doctor")} className="gap-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
              <Calendar className="w-4 h-4" /> View Doctors
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
