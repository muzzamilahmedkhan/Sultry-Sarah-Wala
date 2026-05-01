import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface Achievement {
  id: number;
  title: string;
  description: string;
  detail: string;
  icon: string;
  tier: "bronze" | "silver" | "gold" | "platinum";
  unlocked: boolean;
  progress?: number;
  maxProgress?: number;
  unlockedDate?: string;
  points: number;
}

const ACHIEVEMENTS: Achievement[] = [
  { id: 1, title: "First Connection", description: "Forged your first meaningful bond", detail: "You reached out and made your first connection within the club. Every great story begins with a single introduction.", icon: "🤝", tier: "bronze", unlocked: true, unlockedDate: "January 15, 2024", points: 50 },
  { id: 2, title: "Social Butterfly", description: "Connected with 10 fellow members", detail: "Your social circle has bloomed beautifully. You've cultivated relationships with 10 distinguished members of the club.", icon: "🦋", tier: "silver", unlocked: true, unlockedDate: "February 3, 2024", points: 150 },
  { id: 3, title: "Event Connoisseur", description: "Attended 5 exclusive events", detail: "A true devotee of the social arts. Five curated events attended, each experience more refined than the last.", icon: "🥂", tier: "gold", unlocked: true, unlockedDate: "March 20, 2024", points: 300 },
  { id: 4, title: "Inner Circle", description: "Reach Elite membership tier", detail: "You have ascended to the pinnacle of our community. Elite membership is reserved for only the most distinguished.", icon: "👑", tier: "platinum", unlocked: true, unlockedDate: "April 1, 2024", points: 500 },
  { id: 5, title: "The Connector", description: "Introduced 3 pairs of members", detail: "A true matchmaker of souls. You have facilitated meaningful introductions that blossomed into lasting connections.", icon: "💫", tier: "silver", unlocked: false, progress: 1, maxProgress: 3, points: 200 },
  { id: 6, title: "Night Owl", description: "Attend 3 late-night soirées", detail: "The night is your domain. You thrive in the electric atmosphere of our most intimate late-night gatherings.", icon: "🌙", tier: "bronze", unlocked: false, progress: 2, maxProgress: 3, points: 75 },
  { id: 7, title: "Sophisticate", description: "Complete your full profile", detail: "Every detail tells a story. A fully adorned profile speaks volumes about your dedication to authentic presentation.", icon: "✨", tier: "bronze", unlocked: false, progress: 7, maxProgress: 10, points: 100 },
  { id: 8, title: "Grand Patron", description: "Attend 20 exclusive events", detail: "The ultimate devotee of curated experiences. Twenty events mark you as one of our most cherished patrons.", icon: "🏆", tier: "platinum", unlocked: false, progress: 5, maxProgress: 20, points: 1000 },
];

const TIER_COLORS: Record<string, { border: string; bg: string; text: string; label: string }> = {
  bronze: { border: "rgba(205,127,50,0.4)", bg: "rgba(205,127,50,0.07)", text: "#CD7F32", label: "Bronze" },
  silver: { border: "rgba(192,192,192,0.4)", bg: "rgba(192,192,192,0.07)", text: "#C0C0C0", label: "Silver" },
  gold: { border: "rgba(201,168,76,0.45)", bg: "rgba(201,168,76,0.09)", text: "#C9A84C", label: "Gold" },
  platinum: { border: "rgba(229,228,226,0.45)", bg: "rgba(229,228,226,0.07)", text: "#E5E4E2", label: "Platinum" },
};

export default function Achievements() {
  const [filter, setFilter] = useState<"all" | "unlocked" | "locked">("all");
  const [selected, setSelected] = useState<Achievement | null>(null);

  const filtered = ACHIEVEMENTS.filter((a) => {
    if (filter === "unlocked") return a.unlocked;
    if (filter === "locked") return !a.unlocked;
    return true;
  });

  const totalPoints = ACHIEVEMENTS.filter((a) => a.unlocked).reduce((s, a) => s + a.points, 0);
  const unlocked = ACHIEVEMENTS.filter((a) => a.unlocked).length;

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#0D0A07", color: "#F0E6D3" }}>
      {/* Header */}
      <div style={{ borderBottom: "1px solid rgba(201,168,76,0.1)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "64px 40px 48px" }}>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
              <div style={{ height: "1px", width: "40px", background: "linear-gradient(to right, transparent, #C9A84C)" }} />
              <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.4em", color: "#C9A84C", textTransform: "uppercase" }}>Honours & Distinctions</span>
            </div>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 4vw, 52px)", fontWeight: 900, color: "#F0E6D3", lineHeight: 1.1, marginBottom: "14px" }}>Achievements</h1>
            <p style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300, fontSize: "15px", color: "rgba(240,230,211,0.55)", maxWidth: "440px", lineHeight: 1.7 }}>
              Your journey immortalized. Each distinction a testament to your presence within our exclusive circle.
            </p>
          </motion.div>
        </div>
      </div>

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "40px 40px 80px" }}>
        {/* Stats */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
          style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", marginBottom: "40px" }}>
          {[
            { label: "Total Points", value: totalPoints.toLocaleString(), suffix: "pts" },
            { label: "Unlocked", value: `${unlocked}`, suffix: `/ ${ACHIEVEMENTS.length}` },
            { label: "Completion", value: `${Math.round((unlocked / ACHIEVEMENTS.length) * 100)}`, suffix: "%" },
          ].map((s) => (
            <div key={s.label} style={{ padding: "28px 24px", background: "rgba(24,21,15,0.7)", border: "1px solid rgba(201,168,76,0.12)", textAlign: "center" }}>
              <div style={{ display: "flex", alignItems: "baseline", justifyContent: "center", gap: "6px" }}>
                <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "38px", fontWeight: 700, color: "#C9A84C", lineHeight: 1 }}>{s.value}</span>
                <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "13px", color: "rgba(201,168,76,0.5)", letterSpacing: "0.1em" }}>{s.suffix}</span>
              </div>
              <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.25em", color: "rgba(240,230,211,0.35)", textTransform: "uppercase", marginTop: "10px" }}>{s.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Filter pills */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }}
          style={{ display: "flex", gap: "10px", marginBottom: "36px" }}>
          {(["all", "unlocked", "locked"] as const).map((f) => (
            <button key={f} onClick={() => setFilter(f)}
              style={{ padding: "10px 20px", border: `1px solid ${filter === f ? "#C9A84C" : "rgba(201,168,76,0.18)"}`, background: filter === f ? "rgba(201,168,76,0.1)" : "transparent", color: filter === f ? "#C9A84C" : "rgba(240,230,211,0.4)", fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", cursor: "pointer", transition: "all 0.22s", textTransform: "capitalize" as any }}>
              {f === "all" ? "All" : f === "unlocked" ? "Earned" : "Locked"}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(270px, 1fr))", gap: "20px" }}>
          {filtered.map((ach, i) => {
            const tc = TIER_COLORS[ach.tier];
            return (
              <motion.div key={ach.id}
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: i * 0.06 }}
                onClick={() => setSelected(ach)}
                style={{ padding: "28px 24px", background: ach.unlocked ? tc.bg : "rgba(16,13,9,0.6)", border: `1px solid ${ach.unlocked ? tc.border : "rgba(201,168,76,0.08)"}`, cursor: "pointer", opacity: ach.unlocked ? 1 : 0.55, transition: "all 0.3s", position: "relative", overflow: "hidden" }}
                onMouseEnter={(e) => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.borderColor = ach.unlocked ? tc.border : "rgba(201,168,76,0.25)"; e.currentTarget.style.boxShadow = "0 8px 32px rgba(0,0,0,0.35)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.opacity = ach.unlocked ? "1" : "0.55"; e.currentTarget.style.borderColor = ach.unlocked ? tc.border : "rgba(201,168,76,0.08)"; e.currentTarget.style.boxShadow = "none"; }}>

                {!ach.unlocked && (
                  <div style={{ position: "absolute", inset: 0, background: "rgba(13,10,7,0.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1 }}>
                    <span style={{ fontSize: "28px", opacity: 0.3 }}>🔒</span>
                  </div>
                )}

                <div style={{ textAlign: "center", marginBottom: "20px" }}>
                  <div style={{ fontSize: "40px", marginBottom: "12px", lineHeight: 1, filter: ach.unlocked ? "none" : "grayscale(1)" }}>{ach.icon}</div>
                  <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "8px", letterSpacing: "0.28em", textTransform: "uppercase", color: tc.text, border: `1px solid ${tc.border}`, display: "inline-block", padding: "3px 10px", marginBottom: "12px" }}>{tc.label}</div>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "17px", fontWeight: 600, color: ach.unlocked ? "#F0E6D3" : "rgba(240,230,211,0.5)", marginBottom: "8px", lineHeight: 1.25 }}>{ach.title}</h3>
                  <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "11.5px", color: ach.unlocked ? "rgba(240,230,211,0.52)" : "rgba(240,230,211,0.28)", lineHeight: 1.65 }}>{ach.description}</p>
                </div>

                {/* Progress or date */}
                <div style={{ borderTop: "1px solid rgba(201,168,76,0.1)", paddingTop: "16px" }}>
                  {ach.unlocked ? (
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", color: "rgba(240,230,211,0.35)" }}>Earned {ach.unlockedDate}</span>
                      <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "11px", color: tc.text }}>+{ach.points}</span>
                    </div>
                  ) : ach.progress !== undefined ? (
                    <>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "7px" }}>
                        <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", color: "rgba(240,230,211,0.3)" }}>Progress</span>
                        <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", color: "rgba(240,230,211,0.45)" }}>{ach.progress}/{ach.maxProgress}</span>
                      </div>
                      <div style={{ height: "2px", background: "rgba(201,168,76,0.1)" }}>
                        <div style={{ height: "100%", width: `${Math.round(((ach.progress || 0) / (ach.maxProgress || 1)) * 100)}%`, background: `linear-gradient(to right, ${tc.text}50, ${tc.text})`, transition: "width 0.7s ease" }} />
                      </div>
                    </>
                  ) : (
                    <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", color: "rgba(240,230,211,0.3)", textAlign: "center" }}>Not yet started</div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }}
            style={{ position: "fixed", inset: 0, zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: "24px", background: "rgba(8,6,4,0.88)", backdropFilter: "blur(12px)" }}
            onClick={() => setSelected(null)}>
            <motion.div initial={{ opacity: 0, scale: 0.96, y: 12 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              style={{ background: "#18150f", border: `1px solid ${TIER_COLORS[selected.tier].border}`, maxWidth: "400px", width: "100%", position: "relative", overflow: "hidden" }}>
              <div style={{ height: "4px", background: `linear-gradient(to right, ${TIER_COLORS[selected.tier].text}, transparent)` }} />
              <div style={{ padding: "32px 28px" }}>
                <button onClick={() => setSelected(null)}
                  style={{ position: "absolute", top: "18px", right: "18px", background: "none", border: "none", color: "rgba(240,230,211,0.35)", cursor: "pointer" }}>
                  <X size={16} />
                </button>
                <div style={{ textAlign: "center", marginBottom: "24px" }}>
                  <div style={{ fontSize: "52px", marginBottom: "16px" }}>{selected.icon}</div>
                  <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "8px", letterSpacing: "0.28em", textTransform: "uppercase", color: TIER_COLORS[selected.tier].text, border: `1px solid ${TIER_COLORS[selected.tier].border}`, display: "inline-block", padding: "3px 10px", marginBottom: "14px" }}>{TIER_COLORS[selected.tier].label}</span>
                  <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "24px", fontWeight: 700, color: "#F0E6D3", lineHeight: 1.2, marginBottom: "8px" }}>{selected.title}</h2>
                </div>
                <div style={{ height: "1px", marginBottom: "20px", background: `linear-gradient(to right, ${TIER_COLORS[selected.tier].text}30, transparent)` }} />
                <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "13px", color: "rgba(240,230,211,0.62)", lineHeight: 1.8, marginBottom: "20px", textAlign: "center" }}>{selected.detail}</p>
                <div style={{ display: "flex", justifyContent: "space-between", padding: "16px 0", borderTop: "1px solid rgba(201,168,76,0.1)" }}>
                  <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.18em", color: "rgba(240,230,211,0.35)", textTransform: "uppercase" }}>
                    {selected.unlocked ? `Earned ${selected.unlockedDate}` : selected.progress !== undefined ? `Progress: ${selected.progress}/${selected.maxProgress}` : "Not yet started"}
                  </span>
                  <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "13px", color: TIER_COLORS[selected.tier].text }}>+{selected.points} pts</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
