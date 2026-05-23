import { Link } from "react-router-dom"
import { Leaf, Phone, Mail, MapPin } from "lucide-react"
import { Separator } from "@/components/ui/separator"

export default function Footer() {
  return (
    <footer className="bg-card border-t mt-auto">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary">
                <Leaf className="w-4 h-4 text-primary-foreground" />
              </div>
              <div>
                <div className="font-bold text-sm">Krishna Herbal</div>
                <div className="text-[10px] text-muted-foreground tracking-widest uppercase">Ayurvedic Wellness</div>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Ancient wisdom, modern care. Your trusted partner in holistic Ayurvedic wellness.
            </p>
            <div className="flex flex-col gap-2 text-xs text-muted-foreground">
              <span className="flex items-center gap-2"><Phone className="w-3 h-3" /> 1800-XXX-HERB</span>
              <span className="flex items-center gap-2"><Mail className="w-3 h-3" /> care@krishnaherbal.in</span>
              <span className="flex items-center gap-2"><MapPin className="w-3 h-3" /> Bengaluru, India</span>
            </div>
          </div>

          {/* Consult */}
          <div>
            <h4 className="font-semibold text-sm mb-4">Consultations</h4>
            <ul className="space-y-2">
              {[
                { label: "Video Consultation", to: "/consultation-type" },
                { label: "Find a Doctor", to: "/find-doctor" },
                { label: "Clinic Visit", to: "/consult" },
                { label: "Consult by Concern", to: "/consult" },
              ].map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Wellness */}
          <div>
            <h4 className="font-semibold text-sm mb-4">Wellness</h4>
            <ul className="space-y-2">
              {[
                { label: "Wellness Profile", to: "/lifestyle-profile" },
                { label: "Care Plans", to: "/plans" },
                { label: "Medicine Reminders", to: "/reminders" },
                { label: "My Dashboard", to: "/dashboard" },
              ].map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-sm mb-4">Company</h4>
            <ul className="space-y-2">
              {[
                { label: "About Us", to: "/" },
                { label: "For Doctors", to: "/doctor-onboarding" },
                { label: "Privacy Policy", to: "/" },
                { label: "Terms of Service", to: "/" },
              ].map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; 2025 Krishna Herbal. All rights reserved.
          </p>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <span className="w-2 h-2 rounded-full bg-herb inline-block" />
            Certified Ayurvedic Platform — AYUSH Compliant
          </div>
        </div>
      </div>
    </footer>
  )
}
