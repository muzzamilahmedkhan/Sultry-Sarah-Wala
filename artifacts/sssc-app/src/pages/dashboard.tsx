import { motion } from "framer-motion";
import { Users, Calendar, MessageSquare, Star, ArrowRight, TrendingUp, Bell } from "lucide-react";

const fadeUp = (delay = 0) => ({ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay } });

interface DashboardProps { onNavigate: (page: string) => void; }

const ACTIVITY = [
  { text: "Alexandra Sterling sent you a connection request", time: "5m ago", type: "connect" },
  { text: "Midnight Masquerade event is in 3 days", time: "1h ago", type: "event" },
  { text: "Victoria Windsor liked your profile", time: "2h ago", type: "like" },
  { text: "New message from Marcus Chen", time: "4h ago", type: "message" },
  { text: "You earned the 'Event Connoisseur' achievement", time: "1d ago", type: "achievement" },
];

const UPCOMING = [
  { title: "Midnight Masquerade", date: "May 15", time: "8:00 PM", img: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=300&q=80" },
  { title: "Elite Networking Mixer", date: "May 20", time: "7:00 PM", img: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=300&q=80" },
];

export default function Dashboard({ onNavigate }: DashboardProps) {
  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#0D0A07", color: "#F0E6D3" }}>
      {/* Header */}
      <div style={{ borderBottom: "1px solid rgba(201,168,76,0.1)", background: "rgba(14,11,7,0.8)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "56px 40px 40px" }}>
          <motion.div {...fadeUp(0)}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
              <div style={{ height: "1px", width: "40px", background: "linear-gradient(to right, transparent, #C9A84C)" }} />
              <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.4em", color: "#C9A84C", textTransform: "uppercase" }}>Member Portal</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "16px" }}>
              <div>
                <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 900, color: "#F0E6D3", lineHeight: 1.1, marginBottom: "8px" }}>
                  Good Evening, Sarah
                </h1>
                <p style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300, fontSize: "14px", color: "rgba(240,230,211,0.45)" }}>Welcome back to your sanctuary.</p>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div style={{ position: "relative", cursor: "pointer" }}>
                  <Bell size={18} style={{ color: "rgba(201,168,76,0.6)" }} />
                  <div style={{ position: "absolute", top: "-4px", right: "-4px", width: "14px", height: "14px", borderRadius: "7px", background: "#C9A84C", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "8px", fontWeight: 700, color: "#0D0A07" }}>3</span>
                  </div>
                </div>
                <div style={{ width: "44px", height: "44px", border: "1px solid rgba(201,168,76,0.3)", overflow: "hidden", cursor: "pointer" }} onClick={() => onNavigate("settings")}>
                  <img src="https://i.pinimg.com/736x/76/eb/f3/76ebf3c792ea5bce0781e36d75b5b918.jpg" alt="Profile" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.85)" }} />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "40px 40px 80px" }}>
        {/* Stats */}
        <motion.div {...fadeUp(0.05)} style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "40px" }}>
          {[
            { label: "Connections", value: "24", icon: Users, page: "directory", change: "+3 this week" },
            { label: "Events Attended", value: "12", icon: Calendar, page: "events", change: "Elite status" },
            { label: "Unread Messages", value: "3", icon: MessageSquare, page: "messages", change: "2 new today" },
            { label: "Achievement Points", value: "1,250", icon: Star, page: "achievements", change: "+300 this month" },
          ].map(({ label, value, icon: Icon, page, change }) => (
            <div key={label} onClick={() => onNavigate(page)}
              style={{ padding: "24px", background: "rgba(18,15,10,0.8)", border: "1px solid rgba(201,168,76,0.12)", cursor: "pointer", transition: "all 0.25s" }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.32)"; e.currentTarget.style.boxShadow = "0 4px 24px rgba(0,0,0,0.3)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.12)"; e.currentTarget.style.boxShadow = "none"; }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" }}>
                <Icon size={16} style={{ color: "rgba(201,168,76,0.5)" }} />
                <ArrowRight size={12} style={{ color: "rgba(201,168,76,0.3)" }} />
              </div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "36px", fontWeight: 700, color: "#C9A84C", lineHeight: 1, marginBottom: "6px" }}>{value}</div>
              <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.22em", color: "rgba(240,230,211,0.35)", textTransform: "uppercase", marginBottom: "6px" }}>{label}</div>
              <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", color: "rgba(240,230,211,0.3)" }}>{change}</div>
            </div>
          ))}
        </motion.div>

        {/* Main content grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: "24px" }}>
          {/* Left column */}
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            {/* Membership status */}
            <motion.div {...fadeUp(0.1)} style={{ padding: "32px", background: "rgba(201,168,76,0.05)", border: "1px solid rgba(201,168,76,0.22)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "20px" }}>
                <div>
                  <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.3em", color: "#C9A84C", textTransform: "uppercase", marginBottom: "8px" }}>Membership</div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "26px", fontWeight: 700, color: "#C9A84C" }}>Elite Member</div>
                  <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "12px", color: "rgba(240,230,211,0.4)", marginTop: "4px" }}>Member since January 2023</div>
                </div>
                <div style={{ padding: "8px 16px", border: "1px solid #C9A84C", background: "rgba(201,168,76,0.1)" }}>
                  <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.2em", color: "#C9A84C", textTransform: "uppercase" }}>Elite</div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
                <TrendingUp size={12} style={{ color: "rgba(201,168,76,0.5)" }} />
                <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "11px", color: "rgba(240,230,211,0.4)" }}>1,250 points earned · Renews June 1, 2024</span>
              </div>
              {/* Progress to next tier */}
              <div style={{ marginTop: "20px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                  <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.18em", color: "rgba(240,230,211,0.35)", textTransform: "uppercase" }}>Progress to Platinum</span>
                  <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", color: "rgba(240,230,211,0.4)" }}>1,250 / 2,000 pts</span>
                </div>
                <div style={{ height: "3px", background: "rgba(201,168,76,0.12)" }}>
                  <motion.div initial={{ width: 0 }} animate={{ width: "62.5%" }} transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
                    style={{ height: "100%", background: "linear-gradient(to right, rgba(201,168,76,0.5), #C9A84C)" }} />
                </div>
              </div>
            </motion.div>

            {/* Upcoming events */}
            <motion.div {...fadeUp(0.15)} style={{ padding: "28px", background: "rgba(18,15,10,0.7)", border: "1px solid rgba(201,168,76,0.12)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
                <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.28em", color: "#C9A84C", textTransform: "uppercase" }}>Your Upcoming Events</div>
                <button onClick={() => onNavigate("events")}
                  style={{ display: "flex", alignItems: "center", gap: "5px", background: "none", border: "none", cursor: "pointer", fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.18em", color: "rgba(201,168,76,0.5)", textTransform: "uppercase", transition: "color 0.2s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#C9A84C")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(201,168,76,0.5)")}>
                  View All <ArrowRight size={10} />
                </button>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {UPCOMING.map((ev) => (
                  <div key={ev.title} onClick={() => onNavigate("events")}
                    style={{ display: "flex", gap: "14px", alignItems: "center", padding: "14px", border: "1px solid rgba(201,168,76,0.08)", cursor: "pointer", transition: "all 0.2s" }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.22)"; e.currentTarget.style.background = "rgba(24,21,15,0.6)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.08)"; e.currentTarget.style.background = "transparent"; }}>
                    <div style={{ width: "56px", height: "56px", flexShrink: 0, overflow: "hidden" }}>
                      <img src={ev.img} alt={ev.title} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.6) saturate(0.7)" }} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "14px", fontWeight: 600, color: "#F0E6D3", marginBottom: "4px" }}>{ev.title}</div>
                      <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "11px", color: "rgba(240,230,211,0.4)" }}>{ev.date} at {ev.time}</div>
                    </div>
                    <ArrowRight size={13} style={{ color: "rgba(201,168,76,0.35)", flexShrink: 0 }} />
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Quick links */}
            <motion.div {...fadeUp(0.2)}>
              <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.28em", color: "rgba(201,168,76,0.5)", textTransform: "uppercase", marginBottom: "14px" }}>Quick Access</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "10px" }}>
                {[
                  { label: "Directory", page: "directory", icon: Users },
                  { label: "Events", page: "events", icon: Calendar },
                  { label: "Messages", page: "messages", icon: MessageSquare },
                  { label: "Achievements", page: "achievements", icon: Star },
                  { label: "Settings", page: "settings", icon: Star },
                ].map(({ label, page, icon: Icon }) => (
                  <div key={label} onClick={() => onNavigate(page)}
                    style={{ padding: "16px 14px", border: "1px solid rgba(201,168,76,0.1)", background: "rgba(18,15,10,0.5)", cursor: "pointer", display: "flex", alignItems: "center", gap: "10px", transition: "all 0.2s" }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.28)"; e.currentTarget.style.background = "rgba(24,21,15,0.8)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.1)"; e.currentTarget.style.background = "rgba(18,15,10,0.5)"; }}>
                    <Icon size={13} style={{ color: "rgba(201,168,76,0.45)", flexShrink: 0 }} />
                    <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.15em", color: "rgba(240,230,211,0.5)", textTransform: "uppercase" }}>{label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right column — Activity feed */}
          <motion.div {...fadeUp(0.12)} style={{ background: "rgba(18,15,10,0.7)", border: "1px solid rgba(201,168,76,0.12)", padding: "24px", alignSelf: "start" }}>
            <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.28em", color: "#C9A84C", textTransform: "uppercase", marginBottom: "20px" }}>Recent Activity</div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              {ACTIVITY.map((item, i) => (
                <div key={i} style={{ padding: "14px 0", borderBottom: "1px solid rgba(201,168,76,0.07)", display: "flex", gap: "14px", alignItems: "flex-start" }}>
                  <div style={{ width: "8px", height: "8px", borderRadius: "4px", background: "#C9A84C", flexShrink: 0, marginTop: "5px", opacity: 0.6 }} />
                  <div style={{ flex: 1 }}>
                    <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "12px", color: "rgba(240,230,211,0.58)", lineHeight: 1.6, marginBottom: "4px" }}>{item.text}</p>
                    <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", color: "rgba(240,230,211,0.25)" }}>{item.time}</span>
                  </div>
                </div>
              ))}
            </div>
            <button onClick={() => onNavigate("messages")}
              style={{ width: "100%", marginTop: "20px", padding: "11px", border: "1px solid rgba(201,168,76,0.2)", background: "transparent", color: "rgba(201,168,76,0.55)", fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.22em", textTransform: "uppercase", cursor: "pointer", transition: "all 0.22s" }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#C9A84C"; e.currentTarget.style.color = "#C9A84C"; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.2)"; e.currentTarget.style.color = "rgba(201,168,76,0.55)"; }}>
              View Messages
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
