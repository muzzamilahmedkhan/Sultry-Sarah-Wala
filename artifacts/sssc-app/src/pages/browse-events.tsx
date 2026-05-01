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
  { id: 1, title: "Sultry Soirée: Midnight Masquerade", date: "May 15, 2024", time: "8:00 PM", location: "Sultry Sarah Mansion", attendees: 45, maxAttendees: 60, image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&q=80", category: "soiree", price: "$40", featured: true, description: "An enchanting evening of mystery and seduction behind elegant masks. Dress to impress in formal masquerade attire." },
  { id: 2, title: "Elite Networking Mixer", date: "May 20, 2024", time: "7:00 PM", location: "Rooftop Lounge", attendees: 28, maxAttendees: 40, image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&q=80", category: "networking", price: "$25", description: "Connect with like-minded professionals in an intimate rooftop setting with curated cocktails." },
  { id: 3, title: "Private Couples Retreat", date: "May 25, 2024", time: "6:00 PM", location: "Exclusive Estate", attendees: 12, maxAttendees: 20, image: "https://images.unsplash.com/photo-1555244162-803834f70033?w=800&q=80", category: "private", price: "$150", description: "An intimate evening for couples to explore deeper connections in a luxurious private setting." },
  { id: 4, title: "Sultry Saturday Social", date: "May 18, 2024", time: "9:00 PM", location: "Club Lounge", attendees: 35, maxAttendees: 50, image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&q=80", category: "social", price: "$30", description: "A relaxed social gathering with curated music, handcrafted cocktails, and great conversation." },
  { id: 5, title: "VIP Member Experience", date: "May 22, 2024", time: "8:30 PM", location: "Presidential Suite", attendees: 8, maxAttendees: 12, image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80", category: "vip", price: "$200", description: "An exclusive experience reserved for our most distinguished members. Ultra-intimate and bespoke." },
  { id: 6, title: "Wine & Wisdom Evening", date: "May 28, 2024", time: "7:30 PM", location: "Wine Cellar", attendees: 20, maxAttendees: 30, image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&q=80", category: "social", price: "$45", description: "Fine wines and stimulating intellectual conversation in an elegant underground cellar." },
];

const CATEGORIES = [
  { value: "all", label: "All Events" },
  { value: "soiree", label: "Soirées" },
  { value: "networking", label: "Networking" },
  { value: "private", label: "Private" },
  { value: "social", label: "Social" },
  { value: "vip", label: "VIP" },
];

export default function BrowseEvents() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [registered, setRegistered] = useState<number[]>([]);

  const filtered = EVENTS.filter((e) => {
    if (search && !e.title.toLowerCase().includes(search.toLowerCase())) return false;
    if (category !== "all" && e.category !== category) return false;
    return true;
  });

  const featured = filtered.filter((e) => e.featured);
  const rest = filtered.filter((e) => !e.featured);

  const toggle = (id: number) => setRegistered((p) => p.includes(id) ? p.filter((x) => x !== id) : [...p, id]);

  const capacity = (a: number, m: number) => Math.round((a / m) * 100);

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#0D0A07", color: "#F0E6D3" }}>
      {/* Header */}
      <div style={{ borderBottom: "1px solid rgba(201,168,76,0.1)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "64px 40px 48px" }}>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
              <div style={{ height: "1px", width: "40px", background: "linear-gradient(to right, transparent, #C9A84C)" }} />
              <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.4em", color: "#C9A84C", textTransform: "uppercase" }}>Calendar</span>
            </div>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 4vw, 52px)", fontWeight: 900, color: "#F0E6D3", lineHeight: 1.1, marginBottom: "14px" }}>
              Exclusive Events
            </h1>
            <p style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300, fontSize: "15px", color: "rgba(240,230,211,0.55)", maxWidth: "440px", lineHeight: 1.7 }}>
              Curated experiences for the discerning member. Each event an invitation to transcend the ordinary.
            </p>
          </motion.div>
        </div>
      </div>

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "40px 40px 80px" }}>
        {/* Filters */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
          style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginBottom: "48px", alignItems: "center" }}>
          <div style={{ position: "relative", flex: "1 1 240px" }}>
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search events..."
              style={{ width: "100%", padding: "12px 16px", background: "rgba(24,21,15,0.8)", border: "1px solid rgba(201,168,76,0.2)", color: "#F0E6D3", fontFamily: "'Montserrat', sans-serif", fontSize: "13px", outline: "none", transition: "border-color 0.25s" }}
              onFocus={(e) => (e.currentTarget.style.borderColor = "#C9A84C")}
              onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(201,168,76,0.2)")} />
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {CATEGORIES.map((c) => (
              <button key={c.value} onClick={() => setCategory(c.value)}
                style={{ padding: "10px 16px", fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.18em", textTransform: "uppercase", cursor: "pointer", border: `1px solid ${category === c.value ? "#C9A84C" : "rgba(201,168,76,0.18)"}`, background: category === c.value ? "rgba(201,168,76,0.1)" : "transparent", color: category === c.value ? "#C9A84C" : "rgba(240,230,211,0.4)", transition: "all 0.22s" }}>
                {c.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Featured */}
        {featured.map((event, i) => (
          <motion.div key={event.id} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: i * 0.1 }}
            style={{ marginBottom: "48px", border: "1px solid rgba(201,168,76,0.28)", overflow: "hidden", background: "rgba(20,17,11,0.9)" }}>
            <div style={{ display: "flex", flexDirection: "column" }}>
              {/* Image */}
              <div style={{ position: "relative", height: "320px", overflow: "hidden" }}>
                <img src={event.image} alt={event.title} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.55) saturate(0.75)", transition: "transform 0.7s ease" }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(20,17,11,0.95) 0%, rgba(20,17,11,0.3) 60%, transparent 100%)" }} />
                <div style={{ position: "absolute", top: "20px", left: "24px", display: "flex", alignItems: "center", gap: "6px", background: "rgba(201,168,76,0.92)", padding: "5px 14px" }}>
                  <Star size={10} fill="#0D0A07" color="#0D0A07" />
                  <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.25em", color: "#0D0A07", textTransform: "uppercase" }}>Featured Event</span>
                </div>
                <div style={{ position: "absolute", bottom: "0", left: "0", right: "0", padding: "28px 28px 20px" }}>
                  <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)", fontWeight: 700, color: "#F0E6D3", lineHeight: 1.2, marginBottom: "10px" }}>{event.title}</h2>
                  <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "13px", color: "rgba(240,230,211,0.65)", lineHeight: 1.7, maxWidth: "560px" }}>{event.description}</p>
                </div>
              </div>
              {/* Info row */}
              <div style={{ padding: "24px 28px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0", borderTop: "1px solid rgba(201,168,76,0.1)" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", flex: 1 }}>
                  {[{ icon: Calendar, text: event.date }, { icon: Clock, text: event.time }, { icon: MapPin, text: event.location }, { icon: Users, text: `${event.attendees} / ${event.maxAttendees}` }].map(({ icon: Icon, text }) => (
                    <div key={text} style={{ display: "flex", alignItems: "center", gap: "7px" }}>
                      <Icon size={12} style={{ color: "#C9A84C", flexShrink: 0 }} />
                      <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "12px", color: "rgba(240,230,211,0.55)" }}>{text}</span>
                    </div>
                  ))}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "20px", marginTop: "0" }}>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "26px", color: "#C9A84C", lineHeight: 1 }}>{event.price}</div>
                    <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", color: "rgba(240,230,211,0.3)", marginTop: "2px" }}>per person</div>
                  </div>
                  <button onClick={() => toggle(event.id)}
                    style={{ padding: "13px 28px", border: `1px solid ${registered.includes(event.id) ? "rgba(74,222,128,0.5)" : "#C9A84C"}`, background: registered.includes(event.id) ? "rgba(74,222,128,0.08)" : "rgba(201,168,76,0.1)", color: registered.includes(event.id) ? "#4ade80" : "#C9A84C", fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.22em", textTransform: "uppercase", cursor: "pointer", transition: "all 0.25s", whiteSpace: "nowrap" }}>
                    {registered.includes(event.id) ? "✓ Registered" : "Reserve Spot"}
                  </button>
                </div>
              </div>
              {/* Capacity bar */}
              <div style={{ height: "3px", background: "rgba(201,168,76,0.08)" }}>
                <div style={{ height: "100%", width: `${capacity(event.attendees, event.maxAttendees)}%`, background: "linear-gradient(to right, rgba(201,168,76,0.5), #C9A84C)", transition: "width 0.6s ease" }} />
              </div>
            </div>
          </motion.div>
        ))}

        {/* Section divider */}
        {rest.length > 0 && (
          <>
            <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "32px" }}>
              <div style={{ flex: 1, height: "1px", background: "rgba(201,168,76,0.12)" }} />
              <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.3em", color: "rgba(201,168,76,0.5)", textTransform: "uppercase" }}>Upcoming</span>
              <div style={{ flex: 1, height: "1px", background: "rgba(201,168,76,0.12)" }} />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(330px, 1fr))", gap: "20px" }}>
              {rest.map((event, i) => (
                <motion.div key={event.id} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: i * 0.07 }}
                  style={{ border: "1px solid rgba(201,168,76,0.13)", background: "rgba(20,17,11,0.85)", overflow: "hidden", transition: "border-color 0.3s, box-shadow 0.3s" }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.35)"; e.currentTarget.style.boxShadow = "0 8px 32px rgba(0,0,0,0.3)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.13)"; e.currentTarget.style.boxShadow = "none"; }}>
                  <div style={{ position: "relative", height: "200px", overflow: "hidden" }}>
                    <img src={event.image} alt={event.title} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.55) saturate(0.75)", transition: "transform 0.6s ease" }}
                      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")} />
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(20,17,11,0.9) 0%, transparent 60%)" }} />
                    <div style={{ position: "absolute", top: "14px", right: "14px", fontFamily: "'Playfair Display', serif", fontSize: "18px", color: "#C9A84C", fontWeight: 700 }}>{event.price}</div>
                    <div style={{ position: "absolute", bottom: "14px", left: "16px" }}>
                      <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.18em", color: "rgba(240,230,211,0.5)", textTransform: "uppercase", border: "1px solid rgba(201,168,76,0.2)", padding: "3px 8px" }}>{event.category}</span>
                    </div>
                  </div>
                  <div style={{ padding: "20px 20px 0" }}>
                    <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "17px", fontWeight: 600, color: "#F0E6D3", lineHeight: 1.3, marginBottom: "10px" }}>{event.title}</h3>
                    <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "12px", color: "rgba(240,230,211,0.48)", lineHeight: 1.7, marginBottom: "16px" }}>{event.description}</p>
                    <div style={{ display: "flex", flexDirection: "column", gap: "7px", marginBottom: "16px" }}>
                      {[{ icon: Calendar, text: event.date }, { icon: Clock, text: event.time }, { icon: MapPin, text: event.location }].map(({ icon: Icon, text }) => (
                        <div key={text} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                          <Icon size={11} style={{ color: "#C9A84C", flexShrink: 0 }} />
                          <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "11px", color: "rgba(240,230,211,0.48)" }}>{text}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  {/* Capacity */}
                  <div style={{ padding: "0 20px 4px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "5px" }}>
                      <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", color: "rgba(240,230,211,0.35)" }}>
                        <Users size={9} style={{ display: "inline", marginRight: "4px" }} />{event.attendees}/{event.maxAttendees} attending
                      </span>
                      <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", color: capacity(event.attendees, event.maxAttendees) > 80 ? "rgba(239,68,68,0.7)" : "rgba(240,230,211,0.35)" }}>
                        {capacity(event.attendees, event.maxAttendees)}% full
                      </span>
                    </div>
                    <div style={{ height: "2px", background: "rgba(201,168,76,0.1)", marginBottom: "16px" }}>
                      <div style={{ height: "100%", width: `${capacity(event.attendees, event.maxAttendees)}%`, background: capacity(event.attendees, event.maxAttendees) > 80 ? "rgba(239,68,68,0.6)" : "rgba(201,168,76,0.5)" }} />
                    </div>
                  </div>
                  <div style={{ padding: "0 20px 20px" }}>
                    <button onClick={() => toggle(event.id)}
                      style={{ width: "100%", padding: "11px", border: `1px solid ${registered.includes(event.id) ? "rgba(74,222,128,0.4)" : "#C9A84C"}`, background: registered.includes(event.id) ? "rgba(74,222,128,0.07)" : "transparent", color: registered.includes(event.id) ? "#4ade80" : "#C9A84C", fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", cursor: "pointer", transition: "all 0.25s" }}>
                      {event.attendees >= event.maxAttendees ? "Sold Out" : registered.includes(event.id) ? "✓ Registered" : "Reserve"}
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </>
        )}

        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "80px 0" }}>
            <p style={{ fontFamily: "'Cormorant SC', serif", fontSize: "13px", letterSpacing: "0.25em", color: "rgba(240,230,211,0.25)", textTransform: "uppercase" }}>No events found</p>
          </div>
        )}
      </div>
    </div>
  );
}
