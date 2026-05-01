import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, MapPin, Users, ChevronDown, Star } from "lucide-react";

interface Event {
  id: number;
  title: string;
  date: string;
  time: string;
  location: string;
  attendees: number;
  maxAttendees: number;
  image: string;
  category: string;
  price: string;
  featured?: boolean;
  description: string;
}

const EVENTS: Event[] = [
  { id: 1, title: "Sultry Soirée: Midnight Masquerade", date: "May 15, 2024", time: "8:00 PM", location: "Sultry Sarah Mansion", attendees: 45, maxAttendees: 60, image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&q=80", category: "soiree", price: "$40", featured: true, description: "An enchanting evening of mystery and seduction behind elegant masks. Dress to impress in formal masquerade attire." },
  { id: 2, title: "Elite Networking Mixer", date: "May 20, 2024", time: "7:00 PM", location: "Rooftop Lounge", attendees: 28, maxAttendees: 40, image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600&q=80", category: "networking", price: "$25", description: "Connect with like-minded professionals in an intimate rooftop setting with curated cocktails." },
  { id: 3, title: "Private Couples Retreat", date: "May 25, 2024", time: "6:00 PM", location: "Exclusive Estate", attendees: 12, maxAttendees: 20, image: "https://images.unsplash.com/photo-1555244162-803834f70033?w=600&q=80", category: "private", price: "$150", description: "An intimate evening for couples to explore deeper connections in a luxurious private setting." },
  { id: 4, title: "Sultry Saturday Social", date: "May 18, 2024", time: "9:00 PM", location: "Club Lounge", attendees: 35, maxAttendees: 50, image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=600&q=80", category: "social", price: "$30", description: "A relaxed social gathering with curated music, handcrafted cocktails, and stimulating conversation." },
  { id: 5, title: "VIP Member Experience", date: "May 22, 2024", time: "8:30 PM", location: "Presidential Suite", attendees: 8, maxAttendees: 12, image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80", category: "vip", price: "$200", description: "An exclusive experience reserved for our most distinguished members. Ultra-intimate and bespoke." },
  { id: 6, title: "Wine & Wisdom Evening", date: "May 28, 2024", time: "7:30 PM", location: "Wine Cellar", attendees: 20, maxAttendees: 30, image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600&q=80", category: "social", price: "$45", description: "An evening of fine wines and stimulating intellectual conversation in an underground cellar." },
];

const CATEGORIES = [
  { value: "all", label: "All Events" },
  { value: "soiree", label: "Sultry Soirées" },
  { value: "networking", label: "Networking" },
  { value: "private", label: "Private Events" },
  { value: "social", label: "Social" },
  { value: "vip", label: "VIP Experiences" },
];

export default function BrowseEvents() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [registered, setRegistered] = useState<number[]>([]);

  const filtered = EVENTS.filter((e) => {
    if (search && !e.title.toLowerCase().includes(search.toLowerCase()) && !e.location.toLowerCase().includes(search.toLowerCase())) return false;
    if (category !== "all" && e.category !== category) return false;
    return true;
  });

  const featured = filtered.filter((e) => e.featured);
  const rest = filtered.filter((e) => !e.featured);

  const handleRegister = (id: number) => {
    setRegistered((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#0D0A07", color: "#F0E6D3" }}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-16" style={{ background: "linear-gradient(to right, transparent, #C9A84C)" }} />
            <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "11px", letterSpacing: "0.35em", color: "#C9A84C", textTransform: "uppercase" }}>Calendar</span>
            <div className="h-px w-16" style={{ background: "linear-gradient(to left, transparent, #C9A84C)" }} />
          </div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(36px, 5vw, 60px)", fontWeight: 900, color: "#F0E6D3" }}>Exclusive Events</h1>
          <p className="mt-4 max-w-xl mx-auto" style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300, color: "rgba(240,230,211,0.6)", fontSize: "15px" }}>
            Curated experiences for the discerning member. Each event is an invitation to transcend the ordinary.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }} className="flex flex-col md:flex-row gap-4 mb-12">
          <div className="relative flex-1">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search events..."
              style={{ width: "100%", padding: "12px 16px", background: "rgba(26,20,6,0.9)", border: "1px solid rgba(201,168,76,0.25)", color: "#F0E6D3", fontFamily: "'Montserrat', sans-serif", fontSize: "13px", outline: "none" }}
              onFocus={(e) => (e.currentTarget.style.borderColor = "#C9A84C")}
              onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(201,168,76,0.25)")}
            />
          </div>
          <div className="relative">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              style={{ padding: "12px 36px 12px 16px", background: "rgba(26,20,6,0.9)", border: "1px solid rgba(201,168,76,0.25)", color: "#F0E6D3", fontFamily: "'Montserrat', sans-serif", fontSize: "13px", outline: "none", appearance: "none", cursor: "pointer", minWidth: "180px" }}
            >
              {CATEGORIES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
            </select>
            <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: "#C9A84C" }} />
          </div>
        </motion.div>

        {/* Featured */}
        {featured.length > 0 && (
          <div className="mb-16">
            <div className="flex items-center gap-4 mb-8">
              <div className="h-px flex-1" style={{ background: "linear-gradient(to right, transparent, rgba(201,168,76,0.3))" }} />
              <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "11px", letterSpacing: "0.3em", color: "#C9A84C", textTransform: "uppercase", display: "flex", alignItems: "center", gap: "6px" }}>
                <Star size={11} fill="#C9A84C" /> Featured
              </span>
              <div className="h-px flex-1" style={{ background: "linear-gradient(to left, transparent, rgba(201,168,76,0.3))" }} />
            </div>
            {featured.map((event, i) => (
              <motion.div key={event.id} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: i * 0.1 }}
                style={{ border: "1px solid rgba(201,168,76,0.35)", background: "rgba(20,16,14,0.8)", overflow: "hidden" }}
                className="flex flex-col md:flex-row"
              >
                <div className="relative md:w-2/5 overflow-hidden" style={{ minHeight: "280px" }}>
                  <img src={event.image} alt={event.title} className="w-full h-full object-cover absolute inset-0" style={{ filter: "brightness(0.65) saturate(0.8) sepia(0.15)" }} />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(to right, transparent, rgba(20,16,14,0.6))" }} />
                  <div className="absolute top-4 left-4 px-3 py-1" style={{ background: "rgba(201,168,76,0.9)", fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.25em", color: "#0D0A07", textTransform: "uppercase" }}>
                    Featured Event
                  </div>
                </div>
                <div className="flex-1 p-8 md:p-10 flex flex-col justify-between">
                  <div>
                    <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "26px", fontWeight: 700, color: "#F0E6D3", marginBottom: "12px" }}>{event.title}</h2>
                    <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "13px", color: "rgba(240,230,211,0.6)", lineHeight: 1.8, marginBottom: "20px" }}>{event.description}</p>
                    <div className="grid grid-cols-2 gap-3 mb-6">
                      {[{ icon: Calendar, text: event.date }, { icon: Clock, text: event.time }, { icon: MapPin, text: event.location }, { icon: Users, text: `${event.attendees}/${event.maxAttendees} attending` }].map(({ icon: Icon, text }) => (
                        <div key={text} className="flex items-center gap-2">
                          <Icon size={12} style={{ color: "#C9A84C" }} />
                          <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "12px", color: "rgba(240,230,211,0.6)" }}>{text}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "28px", color: "#C9A84C" }}>{event.price}</div>
                    <button onClick={() => handleRegister(event.id)} disabled={event.attendees >= event.maxAttendees && !registered.includes(event.id)}
                      style={{ padding: "12px 32px", border: `1px solid ${registered.includes(event.id) ? "rgba(201,168,76,0.4)" : "#C9A84C"}`, background: registered.includes(event.id) ? "rgba(201,168,76,0.08)" : "transparent", color: "#C9A84C", fontFamily: "'Cormorant SC', serif", fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", cursor: "pointer", transition: "all 0.3s" }}>
                      {event.attendees >= event.maxAttendees ? "Sold Out" : registered.includes(event.id) ? "Registered ✓" : "Reserve Spot"}
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Rest of events */}
        {rest.length > 0 && (
          <div>
            <div className="flex items-center gap-4 mb-8">
              <div className="h-px flex-1" style={{ background: "linear-gradient(to right, transparent, rgba(201,168,76,0.2))" }} />
              <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "11px", letterSpacing: "0.3em", color: "rgba(201,168,76,0.6)", textTransform: "uppercase" }}>Upcoming Events</span>
              <div className="h-px flex-1" style={{ background: "linear-gradient(to left, transparent, rgba(201,168,76,0.2))" }} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {rest.map((event, i) => (
                <motion.div key={event.id} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: i * 0.07 }}
                  style={{ border: "1px solid rgba(201,168,76,0.15)", background: "rgba(20,16,14,0.8)", overflow: "hidden", transition: "border-color 0.3s, box-shadow 0.3s" }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.35)"; e.currentTarget.style.boxShadow = "0 4px 24px rgba(201,168,76,0.06)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.15)"; e.currentTarget.style.boxShadow = "none"; }}
                >
                  <div className="relative overflow-hidden" style={{ height: "180px" }}>
                    <img src={event.image} alt={event.title} className="w-full h-full object-cover" style={{ filter: "brightness(0.6) saturate(0.8) sepia(0.15)", transition: "transform 0.6s ease" }} />
                    <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(20,16,14,0.8) 0%, transparent 60%)" }} />
                    <div className="absolute bottom-3 left-4">
                      <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.2em", color: "#C9A84C", textTransform: "uppercase", border: "1px solid rgba(201,168,76,0.4)", padding: "2px 8px" }}>{event.price}</span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "17px", fontWeight: 600, color: "#F0E6D3", marginBottom: "8px", lineHeight: 1.3 }}>{event.title}</h3>
                    <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "12px", color: "rgba(240,230,211,0.5)", lineHeight: 1.7, marginBottom: "14px" }}>{event.description}</p>
                    <div className="space-y-1.5 mb-5">
                      {[{ icon: Calendar, text: event.date }, { icon: Clock, text: event.time }, { icon: MapPin, text: event.location }, { icon: Users, text: `${event.attendees}/${event.maxAttendees}` }].map(({ icon: Icon, text }) => (
                        <div key={text} className="flex items-center gap-2">
                          <Icon size={11} style={{ color: "#C9A84C" }} />
                          <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "11px", color: "rgba(240,230,211,0.5)" }}>{text}</span>
                        </div>
                      ))}
                    </div>
                    <button onClick={() => handleRegister(event.id)} disabled={event.attendees >= event.maxAttendees && !registered.includes(event.id)}
                      style={{ width: "100%", padding: "10px", border: `1px solid ${registered.includes(event.id) ? "rgba(201,168,76,0.4)" : "#C9A84C"}`, background: registered.includes(event.id) ? "rgba(201,168,76,0.08)" : "transparent", color: "#C9A84C", fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", cursor: "pointer", transition: "all 0.3s" }}>
                      {event.attendees >= event.maxAttendees ? "Sold Out" : registered.includes(event.id) ? "Registered ✓" : "Reserve"}
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p style={{ fontFamily: "'Cormorant SC', serif", fontSize: "14px", letterSpacing: "0.2em", color: "rgba(240,230,211,0.3)", textTransform: "uppercase" }}>No events found</p>
          </div>
        )}
      </div>
    </div>
  );
}
