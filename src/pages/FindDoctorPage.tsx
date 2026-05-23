import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { Search, Star, Clock, Video, Phone, MapPin, SlidersHorizontal, CircleCheck as CheckCircle } from "lucide-react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const DOCTORS = [
  { id: "1", name: "Dr. Priya Sharma", spec: "Ayurvedic Physician", exp: 12, rating: 4.9, reviews: 842, fee: 499, nextSlot: "Today, 4:30 PM", langs: ["Hindi", "English"], concerns: ["Diabetes", "Weight Loss", "Digestion"], verified: true },
  { id: "2", name: "Dr. Rajan Nair", spec: "Panchakarma Expert", exp: 18, rating: 4.8, reviews: 1204, fee: 699, nextSlot: "Today, 6:00 PM", langs: ["Malayalam", "English"], concerns: ["Arthritis", "Stress", "Back Pain"], verified: true },
  { id: "3", name: "Dr. Ananya Iyer", spec: "Lifestyle & Wellness", exp: 8, rating: 4.9, reviews: 567, fee: 399, nextSlot: "Tomorrow, 10:00 AM", langs: ["Tamil", "English"], concerns: ["PCOS", "Hair Fall", "Skin Problems"], verified: true },
  { id: "4", name: "Dr. Vikram Menon", spec: "Herbal Medicine Specialist", exp: 15, rating: 4.7, reviews: 398, fee: 549, nextSlot: "Today, 7:30 PM", langs: ["Kannada", "English"], concerns: ["Liver Health", "Immunity", "Thyroid"], verified: true },
  { id: "5", name: "Dr. Sunita Patel", spec: "Women's Health & Wellness", exp: 10, rating: 4.9, reviews: 723, fee: 449, nextSlot: "Tomorrow, 9:00 AM", langs: ["Gujarati", "Hindi", "English"], concerns: ["PCOS", "Menstrual Issues", "Fertility"], verified: true },
  { id: "6", name: "Dr. Arjun Krishna", spec: "Nadi Pariksha Expert", exp: 20, rating: 4.8, reviews: 1560, fee: 799, nextSlot: "Today, 8:00 PM", langs: ["Telugu", "English"], concerns: ["Chronic Conditions", "Detox", "Rejuvenation"], verified: true },
]

export default function FindDoctorPage() {
  const navigate = useNavigate()
  const [search, setSearch] = useState("")
  const [sort, setSort] = useState("relevance")
  const [filterOpen, setFilterOpen] = useState(false)

  const filtered = DOCTORS.filter((d) =>
    !search || d.name.toLowerCase().includes(search.toLowerCase()) ||
    d.spec.toLowerCase().includes(search.toLowerCase()) ||
    d.concerns.some((c) => c.toLowerCase().includes(search.toLowerCase()))
  )

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar variant="landing" />

      <main className="flex-1 mx-auto max-w-5xl w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-2 mb-6">
          <h1 className="text-2xl font-bold">Find an Ayurvedic Doctor</h1>
          <p className="text-muted-foreground text-sm">{filtered.length} certified Ayurvedic specialists available</p>
        </div>

        {/* Filters Row */}
        <div className="flex items-center gap-3 mb-6 flex-wrap">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search doctors, speciality, concern..." className="pl-9 h-10" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <Select value={sort} onValueChange={setSort}>
            <SelectTrigger className="w-40 h-10">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="relevance">Relevance</SelectItem>
              <SelectItem value="rating">Rating</SelectItem>
              <SelectItem value="fee-low">Fee: Low to High</SelectItem>
              <SelectItem value="experience">Experience</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="icon" className="h-10 w-10" onClick={() => setFilterOpen(!filterOpen)}>
            <SlidersHorizontal className="w-4 h-4" />
          </Button>
        </div>

        {/* Filter chips */}
        <div className="flex gap-2 flex-wrap mb-6">
          {["Video Available", "Today's Slots", "Under ₹500", "Female Doctors", "Hindi Speaking"].map((chip) => (
            <button key={chip} className="px-3 py-1 text-xs border rounded-full hover:bg-accent hover:border-primary/40 transition-all">
              {chip}
            </button>
          ))}
        </div>

        {/* Doctor Cards */}
        <div className="space-y-4">
          {filtered.map((doc) => (
            <Card key={doc.id} className="hover:shadow-md transition-all cursor-pointer" onClick={() => navigate(`/doctor/${doc.id}`)}>
              <CardContent className="p-5">
                <div className="flex gap-4 items-start">
                  <Avatar size="lg" className="shrink-0">
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold text-lg">
                      {doc.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3 flex-wrap">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">{doc.name}</h3>
                          {doc.verified && <CheckCircle className="w-3.5 h-3.5 text-primary" />}
                        </div>
                        <p className="text-sm text-muted-foreground">{doc.spec} • {doc.exp} yrs experience</p>
                        <div className="flex items-center gap-1 mt-0.5">
                          <Star className="w-3.5 h-3.5 fill-saffron text-saffron" />
                          <span className="text-sm font-medium">{doc.rating}</span>
                          <span className="text-xs text-muted-foreground">({doc.reviews} reviews)</span>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-lg font-bold text-primary">₹{doc.fee}</div>
                        <div className="text-xs text-muted-foreground">per consultation</div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {doc.concerns.map((c) => (
                        <Badge key={c} variant="outline" className="text-xs py-0 px-2">{c}</Badge>
                      ))}
                    </div>

                    <Separator className="my-3" />

                    <div className="flex items-center justify-between flex-wrap gap-3">
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {doc.nextSlot}</span>
                        <span className="flex items-center gap-1"><Video className="w-3 h-3" /> Video</span>
                        <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> Voice</span>
                        <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> Clinic</span>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" onClick={(e) => { e.stopPropagation(); navigate(`/doctor/${doc.id}`) }}>
                          View Profile
                        </Button>
                        <Button size="sm" onClick={(e) => { e.stopPropagation(); navigate("/consultation-type") }}>
                          Book Now
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}
