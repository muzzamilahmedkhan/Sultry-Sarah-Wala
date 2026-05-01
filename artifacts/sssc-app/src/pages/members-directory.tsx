import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, MapPin, Shield, Heart, X, ChevronDown } from "lucide-react";

interface Member {
  id: number;
  name: string;
  username: string;
  bio: string;
  location: string;
  membershipLevel: "elite" | "mainstay" | "socialite";
  avatar: string;
  interests: string[];
  verified: boolean;
  online: boolean;
  joinDate: string;
  lastActive: string;
  optIn: boolean;
}

const MEMBERS: Member[] = [
  { id: 1, name: "Alexandra Sterling", username: "@alex_s", bio: "Sophisticated companion seeking meaningful connections and elegant experiences.", location: "New York, NY", membershipLevel: "elite", avatar: "https://picsum.photos/seed/alexandra/200/200", interests: ["Fine Dining", "Art", "Travel", "Wine"], verified: true, online: true, joinDate: "2023-01-15", lastActive: "2 hours ago", optIn: true },
  { id: 2, name: "Marcus Chen", username: "@marcus_c", bio: "Professional by day, adventurer by night. Looking for genuine connections.", location: "Los Angeles, CA", membershipLevel: "mainstay", avatar: "https://picsum.photos/seed/marcus/200/200", interests: ["Music", "Fitness", "Technology", "Cooking"], verified: true, online: false, joinDate: "2023-03-22", lastActive: "1 day ago", optIn: true },
  { id: 3, name: "Sophia Laurent", username: "@sophia_l", bio: "French expatriate with a passion for culture, cuisine, and conversation.", location: "Miami, FL", membershipLevel: "elite", avatar: "https://picsum.photos/seed/sophia/200/200", interests: ["Culture", "Cuisine", "Languages", "Art"], verified: true, online: true, joinDate: "2022-11-08", lastActive: "5 minutes ago", optIn: true },
  { id: 4, name: "James Mitchell", username: "@james_m", bio: "Entrepreneur and philanthropist seeking like-minded individuals.", location: "Chicago, IL", membershipLevel: "socialite", avatar: "https://picsum.photos/seed/james/200/200", interests: ["Business", "Philosophy", "Golf", "Travel"], verified: false, online: false, joinDate: "2023-06-10", lastActive: "3 days ago", optIn: false },
  { id: 5, name: "Isabella Rose", username: "@isabella_r", bio: "Artist and dreamer looking for inspiration and connection.", location: "San Francisco, CA", membershipLevel: "mainstay", avatar: "https://picsum.photos/seed/isabella/200/200", interests: ["Art", "Photography", "Nature", "Yoga"], verified: true, online: true, joinDate: "2023-02-14", lastActive: "1 hour ago", optIn: true },
  { id: 6, name: "David Thompson", username: "@david_t", bio: "World traveler and storyteller seeking new adventures and friends.", location: "Seattle, WA", membershipLevel: "socialite", avatar: "https://picsum.photos/seed/david/200/200", interests: ["Travel", "Writing", "History", "Music"], verified: false, online: false, joinDate: "2023-04-05", lastActive: "2 weeks ago", optIn: false },
  { id: 7, name: "Victoria Windsor", username: "@victoria_w", bio: "Elite socialite with refined tastes and a passion for the finer things in life.", location: "Beverly Hills, CA", membershipLevel: "elite", avatar: "https://picsum.photos/seed/victoria/200/200", interests: ["Luxury", "Fashion", "Philanthropy", "Opera"], verified: true, online: true, joinDate: "2022-09-20", lastActive: "30 minutes ago", optIn: true },
  { id: 8, name: "Alexander Knight", username: "@alex_k", bio: "Mysterious and sophisticated, seeking deep connections and shared experiences.", location: "Boston, MA", membershipLevel: "mainstay", avatar: "https://picsum.photos/seed/alexander/200/200", interests: ["Literature", "Architecture", "Jazz", "Philosophy"], verified: true, online: false, joinDate: "2023-05-12", lastActive: "6 hours ago", optIn: true },
];

const levelColors = { elite: "#C9A84C", mainstay: "#9CA3AF", socialite: "#6B7280" };
const levelLabels = { elite: "Elite", mainstay: "Mainstay", socialite: "Socialite" };

export default function MembersDirectory() {
  const [search, setSearch] = useState("");
  const [level, setLevel] = useState("all");
  const [onlineOnly, setOnlineOnly] = useState(false);
  const [optInOnly, setOptInOnly] = useState(false);
  const [selected, setSelected] = useState<Member | null>(null);

  const filtered = MEMBERS.filter((m) => {
    if (search && !m.name.toLowerCase().includes(search.toLowerCase()) && !m.location.toLowerCase().includes(search.toLowerCase())) return false;
    if (level !== "all" && m.membershipLevel !== level) return false;
    if (onlineOnly && !m.online) return false;
    if (optInOnly && !m.optIn) return false;
    return true;
  });

  const stats = [
    { label: "Members Found", value: filtered.length },
    { label: "Online Now", value: filtered.filter((m) => m.online).length },
    { label: "Verified", value: filtered.filter((m) => m.verified).length },
    { label: "Opted In", value: filtered.filter((m) => m.optIn).length },
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#0D0A07", color: "#F0E6D3" }}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-16" style={{ background: "linear-gradient(to right, transparent, #C9A84C)" }} />
            <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "11px", letterSpacing: "0.35em", color: "#C9A84C", textTransform: "uppercase" }}>Inner Sanctum</span>
            <div className="h-px w-16" style={{ background: "linear-gradient(to left, transparent, #C9A84C)" }} />
          </div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(36px, 5vw, 60px)", fontWeight: 900, color: "#F0E6D3" }}>Members Directory</h1>
          <p className="mt-4 max-w-xl mx-auto" style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300, color: "rgba(240,230,211,0.6)", fontSize: "15px" }}>
            Discover and connect with our exclusive community of distinguished members.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }} className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {stats.map((s) => (
            <div key={s.label} className="text-center p-5" style={{ border: "1px solid rgba(201,168,76,0.15)", background: "rgba(20,16,14,0.6)" }}>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "32px", fontWeight: 700, color: "#C9A84C" }}>{s.value}</div>
              <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.2em", color: "rgba(240,230,211,0.4)", textTransform: "uppercase", marginTop: "4px" }}>{s.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Filters */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.15 }} className="mb-10">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: "#C9A84C" }} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name or location..."
                style={{ width: "100%", padding: "12px 16px 12px 40px", background: "rgba(26,20,6,0.9)", border: "1px solid rgba(201,168,76,0.25)", color: "#F0E6D3", fontFamily: "'Montserrat', sans-serif", fontSize: "13px", outline: "none" }}
                onFocus={(e) => (e.currentTarget.style.borderColor = "#C9A84C")}
                onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(201,168,76,0.25)")}
              />
            </div>
            <div className="relative">
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                style={{ padding: "12px 36px 12px 16px", background: "rgba(26,20,6,0.9)", border: "1px solid rgba(201,168,76,0.25)", color: "#F0E6D3", fontFamily: "'Montserrat', sans-serif", fontSize: "13px", outline: "none", appearance: "none", cursor: "pointer", minWidth: "160px" }}
              >
                <option value="all">All Levels</option>
                <option value="elite">Elite</option>
                <option value="mainstay">Mainstay</option>
                <option value="socialite">Socialite</option>
              </select>
              <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: "#C9A84C" }} />
            </div>
            <div className="flex gap-4 items-center">
              {[{ label: "Online Only", state: onlineOnly, set: setOnlineOnly }, { label: "Opt-In Only", state: optInOnly, set: setOptInOnly }].map((f) => (
                <button key={f.label} onClick={() => f.set(!f.state)} className="flex items-center gap-2 px-4 py-3 transition-all duration-300" style={{ border: `1px solid ${f.state ? "#C9A84C" : "rgba(201,168,76,0.2)"}`, background: f.state ? "rgba(201,168,76,0.1)" : "transparent", fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.15em", color: f.state ? "#C9A84C" : "rgba(240,230,211,0.5)", textTransform: "uppercase", cursor: "pointer" }}>
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((member, i) => (
            <motion.div key={member.id} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: i * 0.05 }}
              onClick={() => member.optIn && setSelected(member)}
              style={{ background: "rgba(20,16,14,0.8)", border: "1px solid rgba(201,168,76,0.15)", cursor: member.optIn ? "pointer" : "default", opacity: member.optIn ? 1 : 0.5, transition: "border-color 0.3s, box-shadow 0.3s" }}
              className="p-5 relative overflow-hidden group"
              onMouseEnter={(e) => { if (member.optIn) { e.currentTarget.style.borderColor = "rgba(201,168,76,0.4)"; e.currentTarget.style.boxShadow = "0 4px 24px rgba(201,168,76,0.08)"; } }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.15)"; e.currentTarget.style.boxShadow = "none"; }}
            >
              {!member.optIn && (
                <div className="absolute top-3 right-3 px-2 py-1" style={{ border: "1px solid rgba(240,230,211,0.2)", fontFamily: "'Cormorant SC', serif", fontSize: "8px", letterSpacing: "0.2em", color: "rgba(240,230,211,0.4)" }}>PRIVATE</div>
              )}
              <div className="flex items-start gap-3 mb-4">
                <div className="relative flex-shrink-0">
                  <img src={member.avatar} alt={member.name} className="w-14 h-14 object-cover" style={{ filter: "brightness(0.85) saturate(0.9)" }} />
                  <div className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full" style={{ background: member.online ? "#4ade80" : "#374151", border: "2px solid #0D0A07" }} />
                  {member.verified && (
                    <div className="absolute -top-1 -right-1 w-4 h-4 flex items-center justify-center" style={{ background: "#C9A84C" }}>
                      <Shield size={8} color="#0D0A07" />
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px", fontWeight: 600, color: "#F0E6D3", lineHeight: 1.2 }}>{member.name}</div>
                  <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", color: "#C9A84C", letterSpacing: "0.15em", marginTop: "2px" }}>{member.username}</div>
                  <div className="flex items-center gap-1 mt-1">
                    <MapPin size={9} style={{ color: "rgba(240,230,211,0.4)" }} />
                    <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", color: "rgba(240,230,211,0.4)" }}>{member.location}</span>
                  </div>
                </div>
              </div>

              <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "12px", color: "rgba(240,230,211,0.55)", lineHeight: 1.6, marginBottom: "12px" }}>{member.bio}</p>

              <div className="flex flex-wrap gap-1 mb-4">
                {member.interests.slice(0, 3).map((interest) => (
                  <span key={interest} style={{ fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.15em", color: "rgba(201,168,76,0.7)", border: "1px solid rgba(201,168,76,0.2)", padding: "2px 6px", textTransform: "uppercase" }}>{interest}</span>
                ))}
              </div>

              <div className="flex items-center justify-between pt-3" style={{ borderTop: "1px solid rgba(201,168,76,0.1)" }}>
                <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.15em", color: levelColors[member.membershipLevel], textTransform: "uppercase", border: `1px solid ${levelColors[member.membershipLevel]}`, padding: "2px 7px" }}>{levelLabels[member.membershipLevel]}</span>
                {member.optIn && (
                  <button onClick={(e) => { e.stopPropagation(); setSelected(member); }} style={{ display: "flex", alignItems: "center", gap: "4px", fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.15em", color: "#C9A84C", textTransform: "uppercase", background: "none", border: "none", cursor: "pointer" }}>
                    <Heart size={10} /> Connect
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p style={{ fontFamily: "'Cormorant SC', serif", fontSize: "14px", letterSpacing: "0.2em", color: "rgba(240,230,211,0.3)", textTransform: "uppercase" }}>No members found</p>
          </div>
        )}
      </div>

      {/* Member Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(13,10,7,0.9)", backdropFilter: "blur(8px)" }} onClick={() => setSelected(null)}>
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.3 }} onClick={(e) => e.stopPropagation()} style={{ background: "#141010", border: "1px solid rgba(201,168,76,0.3)", maxWidth: "480px", width: "100%", padding: "32px", position: "relative" }}>
              <button onClick={() => setSelected(null)} className="absolute top-4 right-4" style={{ background: "none", border: "none", color: "rgba(240,230,211,0.4)", cursor: "pointer" }}>
                <X size={18} />
              </button>
              <div className="flex items-center gap-4 mb-6">
                <img src={selected.avatar} alt={selected.name} className="w-20 h-20 object-cover" style={{ filter: "brightness(0.85)" }} />
                <div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", fontWeight: 700, color: "#F0E6D3" }}>{selected.name}</div>
                  <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "11px", color: "#C9A84C", letterSpacing: "0.2em", margin: "4px 0" }}>{selected.username}</div>
                  <div className="flex items-center gap-1">
                    <MapPin size={10} style={{ color: "rgba(240,230,211,0.4)" }} />
                    <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "11px", color: "rgba(240,230,211,0.4)" }}>{selected.location}</span>
                  </div>
                </div>
              </div>
              <div className="h-px mb-5" style={{ background: "linear-gradient(to right, transparent, rgba(201,168,76,0.3), transparent)" }} />
              <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "13px", color: "rgba(240,230,211,0.7)", lineHeight: 1.8, marginBottom: "16px" }}>{selected.bio}</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {selected.interests.map((i) => (
                  <span key={i} style={{ fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.15em", color: "#C9A84C", border: "1px solid rgba(201,168,76,0.3)", padding: "3px 8px", textTransform: "uppercase" }}>{i}</span>
                ))}
              </div>
              <div className="flex gap-3">
                <button className="luxury-btn flex-1">Send Message</button>
                <button className="luxury-btn flex-1" style={{ background: "rgba(201,168,76,0.08)" }}>
                  <Heart size={12} /> Connect
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
