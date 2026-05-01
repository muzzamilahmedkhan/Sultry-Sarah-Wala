import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, MapPin, Shield, Heart, X, ChevronDown, Users } from "lucide-react";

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
  { id: 1, name: "Alexandra Sterling", username: "@alex_s", bio: "Sophisticated companion seeking meaningful connections and elegant experiences.", location: "New York, NY", membershipLevel: "elite", avatar: "https://picsum.photos/seed/alexandra/300/300", interests: ["Fine Dining", "Art", "Travel", "Wine"], verified: true, online: true, joinDate: "2023-01-15", lastActive: "2 hours ago", optIn: true },
  { id: 2, name: "Marcus Chen", username: "@marcus_c", bio: "Professional by day, adventurer by night. Looking for genuine connections.", location: "Los Angeles, CA", membershipLevel: "mainstay", avatar: "https://picsum.photos/seed/marcus/300/300", interests: ["Music", "Fitness", "Technology", "Cooking"], verified: true, online: false, joinDate: "2023-03-22", lastActive: "1 day ago", optIn: true },
  { id: 3, name: "Sophia Laurent", username: "@sophia_l", bio: "French expatriate with a passion for culture, cuisine, and conversation.", location: "Miami, FL", membershipLevel: "elite", avatar: "https://picsum.photos/seed/sophia/300/300", interests: ["Culture", "Cuisine", "Languages", "Art"], verified: true, online: true, joinDate: "2022-11-08", lastActive: "5 minutes ago", optIn: true },
  { id: 4, name: "James Mitchell", username: "@james_m", bio: "Entrepreneur and philanthropist seeking like-minded individuals.", location: "Chicago, IL", membershipLevel: "socialite", avatar: "https://picsum.photos/seed/james/300/300", interests: ["Business", "Philosophy", "Golf", "Travel"], verified: false, online: false, joinDate: "2023-06-10", lastActive: "3 days ago", optIn: false },
  { id: 5, name: "Isabella Rose", username: "@isabella_r", bio: "Artist and dreamer looking for inspiration and meaningful connection.", location: "San Francisco, CA", membershipLevel: "mainstay", avatar: "https://picsum.photos/seed/isabella/300/300", interests: ["Art", "Photography", "Nature", "Yoga"], verified: true, online: true, joinDate: "2023-02-14", lastActive: "1 hour ago", optIn: true },
  { id: 6, name: "David Thompson", username: "@david_t", bio: "World traveler and storyteller seeking new adventures and friends.", location: "Seattle, WA", membershipLevel: "socialite", avatar: "https://picsum.photos/seed/david/300/300", interests: ["Travel", "Writing", "History", "Music"], verified: false, online: false, joinDate: "2023-04-05", lastActive: "2 weeks ago", optIn: false },
  { id: 7, name: "Victoria Windsor", username: "@victoria_w", bio: "Elite socialite with refined tastes and a passion for the finer things in life.", location: "Beverly Hills, CA", membershipLevel: "elite", avatar: "https://picsum.photos/seed/victoria/300/300", interests: ["Luxury", "Fashion", "Philanthropy", "Opera"], verified: true, online: true, joinDate: "2022-09-20", lastActive: "30 minutes ago", optIn: true },
  { id: 8, name: "Alexander Knight", username: "@alex_k", bio: "Mysterious and sophisticated, seeking deep connections and shared experiences.", location: "Boston, MA", membershipLevel: "mainstay", avatar: "https://picsum.photos/seed/alexander/300/300", interests: ["Literature", "Architecture", "Jazz", "Philosophy"], verified: true, online: false, joinDate: "2023-05-12", lastActive: "6 hours ago", optIn: true },
];

const LEVEL_COLOR: Record<string, string> = { elite: "#C9A84C", mainstay: "#9CA3AF", socialite: "#6B7280" };

export default function MembersDirectory() {
  const [search, setSearch] = useState("");
  const [level, setLevel] = useState("all");
  const [onlineOnly, setOnlineOnly] = useState(false);
  const [selected, setSelected] = useState<Member | null>(null);

  const filtered = MEMBERS.filter((m) => {
    if (search && !m.name.toLowerCase().includes(search.toLowerCase()) && !m.location.toLowerCase().includes(search.toLowerCase())) return false;
    if (level !== "all" && m.membershipLevel !== level) return false;
    if (onlineOnly && !m.online) return false;
    return true;
  });

  const stats = [
    { label: "Total Members", value: filtered.length, icon: Users },
    { label: "Online Now", value: filtered.filter((m) => m.online).length },
    { label: "Verified", value: filtered.filter((m) => m.verified).length },
    { label: "Available", value: filtered.filter((m) => m.optIn).length },
  ];

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#0D0A07", color: "#F0E6D3" }}>
      {/* Page Header */}
      <div style={{ borderBottom: "1px solid rgba(201,168,76,0.1)", paddingBottom: "0" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "64px 40px 48px" }}>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
              <div style={{ height: "1px", width: "40px", background: "linear-gradient(to right, transparent, #C9A84C)" }} />
              <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.4em", color: "#C9A84C", textTransform: "uppercase" }}>Inner Sanctum</span>
            </div>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 4vw, 52px)", fontWeight: 900, color: "#F0E6D3", lineHeight: 1.1, marginBottom: "14px" }}>
              Members Directory
            </h1>
            <p style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300, fontSize: "15px", color: "rgba(240,230,211,0.55)", maxWidth: "480px", lineHeight: 1.7 }}>
              Discover and connect with our exclusive community of distinguished members.
            </p>
          </motion.div>
        </div>
      </div>

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "40px 40px 80px" }}>
        {/* Stats Row */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
          style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "40px" }}>
          {stats.map((s) => (
            <div key={s.label} style={{ padding: "24px 20px", background: "rgba(24,21,15,0.7)", border: "1px solid rgba(201,168,76,0.12)", textAlign: "center" }}>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "36px", fontWeight: 700, color: "#C9A84C", lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.22em", color: "rgba(240,230,211,0.35)", textTransform: "uppercase", marginTop: "8px" }}>{s.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Filters */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }}
          style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginBottom: "40px", alignItems: "center" }}>
          {/* Search */}
          <div style={{ position: "relative", flex: "1 1 280px" }}>
            <Search size={13} style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", color: "rgba(201,168,76,0.5)", pointerEvents: "none" }} />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name or location..."
              style={{ width: "100%", padding: "12px 16px 12px 38px", background: "rgba(24,21,15,0.8)", border: "1px solid rgba(201,168,76,0.2)", color: "#F0E6D3", fontFamily: "'Montserrat', sans-serif", fontSize: "13px", outline: "none", transition: "border-color 0.25s" }}
              onFocus={(e) => (e.currentTarget.style.borderColor = "#C9A84C")}
              onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(201,168,76,0.2)")} />
          </div>
          {/* Level filter */}
          <div style={{ position: "relative" }}>
            <select value={level} onChange={(e) => setLevel(e.target.value)}
              style={{ padding: "12px 40px 12px 16px", background: "rgba(24,21,15,0.8)", border: "1px solid rgba(201,168,76,0.2)", color: "#F0E6D3", fontFamily: "'Montserrat', sans-serif", fontSize: "13px", outline: "none", appearance: "none", cursor: "pointer", minWidth: "160px" }}>
              <option value="all">All Levels</option>
              <option value="elite">Elite</option>
              <option value="mainstay">Mainstay</option>
              <option value="socialite">Socialite</option>
            </select>
            <ChevronDown size={12} style={{ position: "absolute", right: "14px", top: "50%", transform: "translateY(-50%)", color: "#C9A84C", pointerEvents: "none" }} />
          </div>
          {/* Online toggle */}
          <button onClick={() => setOnlineOnly(!onlineOnly)}
            style={{ padding: "12px 20px", border: `1px solid ${onlineOnly ? "#C9A84C" : "rgba(201,168,76,0.2)"}`, background: onlineOnly ? "rgba(201,168,76,0.1)" : "transparent", color: onlineOnly ? "#C9A84C" : "rgba(240,230,211,0.45)", fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.18em", textTransform: "uppercase", cursor: "pointer", transition: "all 0.25s", display: "flex", alignItems: "center", gap: "6px" }}>
            <div style={{ width: "7px", height: "7px", borderRadius: "50%", background: onlineOnly ? "#4ade80" : "rgba(240,230,211,0.2)" }} />
            Online Only
          </button>
        </motion.div>

        {/* Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px" }}>
          {filtered.map((member, i) => (
            <motion.div key={member.id}
              initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: i * 0.06 }}
              onClick={() => member.optIn && setSelected(member)}
              style={{ background: "rgba(20,17,11,0.85)", border: "1px solid rgba(201,168,76,0.13)", cursor: member.optIn ? "pointer" : "default", opacity: member.optIn ? 1 : 0.5, transition: "border-color 0.3s, box-shadow 0.3s", overflow: "hidden" }}
              onMouseEnter={(e) => { if (member.optIn) { e.currentTarget.style.borderColor = "rgba(201,168,76,0.38)"; e.currentTarget.style.boxShadow = "0 8px 32px rgba(0,0,0,0.3)"; } }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.13)"; e.currentTarget.style.boxShadow = "none"; }}>

              {/* Card Image Band */}
              <div style={{ position: "relative", height: "100px", background: `linear-gradient(135deg, rgba(201,168,76,0.06) 0%, rgba(20,17,11,0) 100%)`, borderBottom: "1px solid rgba(201,168,76,0.08)" }}>
                {!member.optIn && (
                  <div style={{ position: "absolute", top: "12px", right: "12px", fontFamily: "'Cormorant SC', serif", fontSize: "8px", letterSpacing: "0.22em", color: "rgba(240,230,211,0.4)", border: "1px solid rgba(240,230,211,0.15)", padding: "3px 8px", textTransform: "uppercase" }}>Private</div>
                )}
                {/* Avatar */}
                <div style={{ position: "absolute", bottom: "-28px", left: "24px" }}>
                  <div style={{ position: "relative", width: "64px", height: "64px", border: "2px solid rgba(201,168,76,0.4)" }}>
                    <img src={member.avatar} alt={member.name} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.88)" }} />
                    <div style={{ position: "absolute", bottom: "2px", right: "2px", width: "10px", height: "10px", borderRadius: "50%", background: member.online ? "#4ade80" : "#4b5563", border: "2px solid #141108" }} />
                  </div>
                  {member.verified && (
                    <div style={{ position: "absolute", top: "-6px", right: "-6px", width: "18px", height: "18px", background: "#C9A84C", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Shield size={9} color="#0D0A07" />
                    </div>
                  )}
                </div>
              </div>

              {/* Card Body */}
              <div style={{ padding: "40px 24px 24px" }}>
                <div style={{ marginBottom: "12px" }}>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "17px", fontWeight: 600, color: "#F0E6D3", lineHeight: 1.2 }}>{member.name}</div>
                  <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", color: "#C9A84C", letterSpacing: "0.18em", marginTop: "4px" }}>{member.username}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: "5px", marginTop: "6px" }}>
                    <MapPin size={10} style={{ color: "rgba(240,230,211,0.35)", flexShrink: 0 }} />
                    <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "11px", color: "rgba(240,230,211,0.4)" }}>{member.location}</span>
                  </div>
                </div>

                <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "12.5px", color: "rgba(240,230,211,0.52)", lineHeight: 1.7, marginBottom: "16px" }}>{member.bio}</p>

                {/* Interests */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "20px" }}>
                  {member.interests.slice(0, 3).map((tag) => (
                    <span key={tag} style={{ fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.15em", color: "rgba(201,168,76,0.65)", border: "1px solid rgba(201,168,76,0.18)", padding: "3px 8px", textTransform: "uppercase" }}>{tag}</span>
                  ))}
                </div>

                {/* Footer */}
                <div style={{ paddingTop: "16px", borderTop: "1px solid rgba(201,168,76,0.08)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.18em", textTransform: "uppercase", color: LEVEL_COLOR[member.membershipLevel], border: `1px solid ${LEVEL_COLOR[member.membershipLevel]}30`, padding: "3px 8px" }}>
                    {member.membershipLevel.charAt(0).toUpperCase() + member.membershipLevel.slice(1)}
                  </span>
                  {member.optIn && (
                    <button onClick={(e) => { e.stopPropagation(); setSelected(member); }}
                      style={{ display: "flex", alignItems: "center", gap: "5px", fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.18em", color: "rgba(201,168,76,0.6)", textTransform: "uppercase", background: "none", border: "none", cursor: "pointer", padding: "0", transition: "color 0.2s" }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "#C9A84C")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(201,168,76,0.6)")}>
                      <Heart size={11} /> Connect
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "80px 0" }}>
            <p style={{ fontFamily: "'Cormorant SC', serif", fontSize: "13px", letterSpacing: "0.25em", color: "rgba(240,230,211,0.25)", textTransform: "uppercase" }}>No members found</p>
          </div>
        )}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
            style={{ position: "fixed", inset: 0, zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: "24px", background: "rgba(8,6,4,0.88)", backdropFilter: "blur(12px)" }}
            onClick={() => setSelected(null)}>
            <motion.div initial={{ opacity: 0, scale: 0.96, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.28 }}
              onClick={(e) => e.stopPropagation()}
              style={{ background: "#18150f", border: "1px solid rgba(201,168,76,0.28)", maxWidth: "460px", width: "100%", position: "relative", overflow: "hidden" }}>
              {/* Modal top bar */}
              <div style={{ height: "6px", background: `linear-gradient(to right, ${LEVEL_COLOR[selected.membershipLevel]}, transparent)` }} />
              <div style={{ padding: "32px" }}>
                <button onClick={() => setSelected(null)}
                  style={{ position: "absolute", top: "20px", right: "20px", background: "none", border: "none", color: "rgba(240,230,211,0.35)", cursor: "pointer", lineHeight: 1 }}>
                  <X size={17} />
                </button>
                <div style={{ display: "flex", gap: "18px", alignItems: "flex-start", marginBottom: "24px" }}>
                  <div style={{ position: "relative", flexShrink: 0 }}>
                    <img src={selected.avatar} alt={selected.name} style={{ width: "76px", height: "76px", objectFit: "cover", filter: "brightness(0.88)" }} />
                    <div style={{ position: "absolute", bottom: "3px", right: "3px", width: "11px", height: "11px", borderRadius: "50%", background: selected.online ? "#4ade80" : "#4b5563", border: "2px solid #18150f" }} />
                  </div>
                  <div>
                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", fontWeight: 700, color: "#F0E6D3", lineHeight: 1.2 }}>{selected.name}</div>
                    <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", color: "#C9A84C", letterSpacing: "0.2em", margin: "6px 0 8px" }}>{selected.username}</div>
                    <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                      <MapPin size={10} style={{ color: "rgba(240,230,211,0.35)" }} />
                      <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "11px", color: "rgba(240,230,211,0.4)" }}>{selected.location}</span>
                    </div>
                  </div>
                </div>
                <div style={{ height: "1px", marginBottom: "20px", background: "linear-gradient(to right, rgba(201,168,76,0.25), transparent)" }} />
                <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "13px", color: "rgba(240,230,211,0.62)", lineHeight: 1.8, marginBottom: "20px" }}>{selected.bio}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "7px", marginBottom: "28px" }}>
                  {selected.interests.map((tag) => (
                    <span key={tag} style={{ fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.15em", color: "#C9A84C", border: "1px solid rgba(201,168,76,0.25)", padding: "4px 10px", textTransform: "uppercase" }}>{tag}</span>
                  ))}
                </div>
                <div style={{ display: "flex", gap: "10px" }}>
                  <button style={{ flex: 1, padding: "12px", border: "1px solid rgba(201,168,76,0.3)", background: "transparent", color: "rgba(240,230,211,0.65)", fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", cursor: "pointer", transition: "all 0.2s" }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#C9A84C"; e.currentTarget.style.color = "#C9A84C"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.3)"; e.currentTarget.style.color = "rgba(240,230,211,0.65)"; }}>
                    View Profile
                  </button>
                  <button style={{ flex: 1, padding: "12px", border: "1px solid #C9A84C", background: "rgba(201,168,76,0.1)", color: "#C9A84C", fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "7px", transition: "all 0.2s" }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(201,168,76,0.18)")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(201,168,76,0.1)")}>
                    <Heart size={12} /> Connect
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
