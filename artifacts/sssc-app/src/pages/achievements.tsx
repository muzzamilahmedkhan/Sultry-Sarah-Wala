import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, Star, Award, Target, Calendar, X, ChevronDown } from "lucide-react";

interface Achievement {
  id: number;
  title: string;
  description: string;
  emoji: string;
  category: string;
  tier: "bronze" | "silver" | "gold" | "platinum";
  points: number;
  unlocked: boolean;
  unlockedDate?: string;
  progress: number;
  max: number;
}

const tierColors = { bronze: "#CD7F32", silver: "#9CA3AF", gold: "#C9A84C", platinum: "#E5E7EB" };
const tierLabels = { bronze: "Bronze", silver: "Silver", gold: "Gold", platinum: "Platinum" };

const ACHIEVEMENTS: Achievement[] = [
  { id: 1, title: "First Connection", description: "Connect with your first member in the directory", emoji: "🤝", category: "social", tier: "bronze", points: 10, unlocked: true, unlockedDate: "2023-01-15", progress: 1, max: 1 },
  { id: 2, title: "Social Butterfly", description: "Connect with 25 different members", emoji: "🦋", category: "social", tier: "silver", points: 50, unlocked: true, unlockedDate: "2023-02-20", progress: 25, max: 25 },
  { id: 3, title: "Networker Supreme", description: "Connect with 100 different members", emoji: "🌟", category: "social", tier: "gold", points: 100, unlocked: false, progress: 67, max: 100 },
  { id: 4, title: "Event Enthusiast", description: "Attend your first exclusive event", emoji: "🎭", category: "events", tier: "bronze", points: 15, unlocked: true, unlockedDate: "2023-01-25", progress: 1, max: 1 },
  { id: 5, title: "Soirée Regular", description: "Attend 10 exclusive events", emoji: "🥂", category: "events", tier: "silver", points: 75, unlocked: true, unlockedDate: "2023-04-10", progress: 10, max: 10 },
  { id: 6, title: "Event Connoisseur", description: "Attend 25 exclusive events", emoji: "✨", category: "events", tier: "gold", points: 150, unlocked: false, progress: 18, max: 25 },
  { id: 7, title: "Message Maven", description: "Send your first message", emoji: "💌", category: "messaging", tier: "bronze", points: 5, unlocked: true, unlockedDate: "2023-01-16", progress: 1, max: 1 },
  { id: 8, title: "Conversationalist", description: "Have 50 conversations", emoji: "💬", category: "messaging", tier: "silver", points: 60, unlocked: false, progress: 32, max: 50 },
  { id: 9, title: "Club Loyalist", description: "Maintain membership for 1 year", emoji: "👑", category: "membership", tier: "gold", points: 200, unlocked: true, unlockedDate: "2024-01-15", progress: 1, max: 1 },
  { id: 10, title: "Elite Status", description: "Upgrade to Elite membership tier", emoji: "💎", category: "membership", tier: "platinum", points: 500, unlocked: false, progress: 0, max: 1 },
  { id: 11, title: "Profile Perfectionist", description: "Complete your profile 100%", emoji: "🎨", category: "profile", tier: "bronze", points: 20, unlocked: true, unlockedDate: "2023-01-20", progress: 1, max: 1 },
  { id: 12, title: "Directory Star", description: "Receive 50 profile views", emoji: "⭐", category: "profile", tier: "silver", points: 40, unlocked: false, progress: 34, max: 50 },
];

const CATEGORIES = [
  { value: "all", label: "All" },
  { value: "social", label: "Social" },
  { value: "events", label: "Events" },
  { value: "messaging", label: "Messaging" },
  { value: "membership", label: "Membership" },
  { value: "profile", label: "Profile" },
];

export default function Achievements() {
  const [category, setCategory] = useState("all");
  const [tierFilter, setTierFilter] = useState("all");
  const [unlockedOnly, setUnlockedOnly] = useState(false);
  const [selected, setSelected] = useState<Achievement | null>(null);

  const filtered = ACHIEVEMENTS.filter((a) => {
    if (category !== "all" && a.category !== category) return false;
    if (tierFilter !== "all" && a.tier !== tierFilter) return false;
    if (unlockedOnly && !a.unlocked) return false;
    return true;
  });

  const unlocked = ACHIEVEMENTS.filter((a) => a.unlocked).length;
  const totalPoints = ACHIEVEMENTS.filter((a) => a.unlocked).reduce((sum, a) => sum + a.points, 0);
  const completion = Math.round((unlocked / ACHIEVEMENTS.length) * 100);

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#0D0A07", color: "#F0E6D3" }}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-16" style={{ background: "linear-gradient(to right, transparent, #C9A84C)" }} />
            <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "11px", letterSpacing: "0.35em", color: "#C9A84C", textTransform: "uppercase" }}>Honours</span>
            <div className="h-px w-16" style={{ background: "linear-gradient(to left, transparent, #C9A84C)" }} />
          </div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(36px, 5vw, 60px)", fontWeight: 900, color: "#F0E6D3" }}>Achievements</h1>
          <p className="mt-4 max-w-xl mx-auto" style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300, color: "rgba(240,230,211,0.6)", fontSize: "15px" }}>
            Your legacy within the club. Each achievement a testament to your distinguished presence.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }} className="grid grid-cols-3 gap-4 mb-12">
          {[
            { icon: Trophy, value: `${unlocked}/${ACHIEVEMENTS.length}`, label: "Unlocked" },
            { icon: Star, value: totalPoints.toLocaleString(), label: "Total Points" },
            { icon: Award, value: `${completion}%`, label: "Completion" },
          ].map(({ icon: Icon, value, label }) => (
            <div key={label} className="text-center p-6 relative" style={{ border: "1px solid rgba(201,168,76,0.15)", background: "rgba(20,16,14,0.6)" }}>
              <Icon size={16} style={{ color: "#C9A84C", margin: "0 auto 8px" }} />
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "32px", fontWeight: 700, color: "#C9A84C" }}>{value}</div>
              <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.2em", color: "rgba(240,230,211,0.4)", textTransform: "uppercase", marginTop: "4px" }}>{label}</div>
            </div>
          ))}
        </motion.div>

        {/* Filters */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.15 }} className="flex flex-wrap gap-3 mb-10">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button key={c.value} onClick={() => setCategory(c.value)} style={{ padding: "7px 16px", fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.15em", textTransform: "uppercase", cursor: "pointer", border: `1px solid ${category === c.value ? "#C9A84C" : "rgba(201,168,76,0.2)"}`, background: category === c.value ? "rgba(201,168,76,0.1)" : "transparent", color: category === c.value ? "#C9A84C" : "rgba(240,230,211,0.4)", transition: "all 0.2s" }}>{c.label}</button>
            ))}
          </div>
          <div className="relative ml-auto flex items-center gap-3">
            <div className="relative">
              <select value={tierFilter} onChange={(e) => setTierFilter(e.target.value)} style={{ padding: "8px 30px 8px 12px", background: "rgba(26,20,6,0.9)", border: "1px solid rgba(201,168,76,0.2)", color: "#F0E6D3", fontFamily: "'Montserrat', sans-serif", fontSize: "12px", outline: "none", appearance: "none", cursor: "pointer" }}>
                <option value="all">All Tiers</option>
                <option value="bronze">Bronze</option>
                <option value="silver">Silver</option>
                <option value="gold">Gold</option>
                <option value="platinum">Platinum</option>
              </select>
              <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: "#C9A84C" }} />
            </div>
            <button onClick={() => setUnlockedOnly(!unlockedOnly)} style={{ padding: "8px 14px", fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.15em", textTransform: "uppercase", cursor: "pointer", border: `1px solid ${unlockedOnly ? "#C9A84C" : "rgba(201,168,76,0.2)"}`, background: unlockedOnly ? "rgba(201,168,76,0.1)" : "transparent", color: unlockedOnly ? "#C9A84C" : "rgba(240,230,211,0.4)", transition: "all 0.2s" }}>
              Unlocked Only
            </button>
          </div>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((achievement, i) => (
            <motion.div key={achievement.id} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: i * 0.05 }}
              onClick={() => setSelected(achievement)}
              style={{ padding: "20px", border: `1px solid ${achievement.unlocked ? `${tierColors[achievement.tier]}30` : "rgba(201,168,76,0.1)"}`, background: achievement.unlocked ? "rgba(20,16,14,0.9)" : "rgba(16,12,10,0.6)", cursor: "pointer", opacity: achievement.unlocked ? 1 : 0.65, transition: "all 0.3s", position: "relative", overflow: "hidden" }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = `${tierColors[achievement.tier]}60`; e.currentTarget.style.boxShadow = `0 4px 20px ${tierColors[achievement.tier]}10`; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = achievement.unlocked ? `${tierColors[achievement.tier]}30` : "rgba(201,168,76,0.1)"; e.currentTarget.style.boxShadow = "none"; }}
            >
              {achievement.unlocked && (
                <div className="absolute top-0 right-0 w-12 h-12 overflow-hidden">
                  <div style={{ position: "absolute", top: "-6px", right: "-6px", width: "32px", height: "32px", background: `${tierColors[achievement.tier]}20`, transform: "rotate(45deg)" }} />
                </div>
              )}
              <div className="flex items-start gap-3 mb-4">
                <div style={{ fontSize: "32px", lineHeight: 1, filter: achievement.unlocked ? "none" : "grayscale(1) opacity(0.4)" }}>{achievement.emoji}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px", fontWeight: 600, color: achievement.unlocked ? "#F0E6D3" : "rgba(240,230,211,0.4)", lineHeight: 1.3 }}>{achievement.title}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "5px" }}>
                    <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.15em", color: tierColors[achievement.tier], textTransform: "uppercase", border: `1px solid ${tierColors[achievement.tier]}40`, padding: "1px 6px" }}>{tierLabels[achievement.tier]}</span>
                    <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", color: achievement.unlocked ? "#C9A84C" : "rgba(240,230,211,0.3)" }}>+{achievement.points} pts</span>
                  </div>
                </div>
              </div>
              <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "12px", color: "rgba(240,230,211,0.5)", lineHeight: 1.6, marginBottom: "14px" }}>{achievement.description}</p>
              <div>
                <div style={{ height: "3px", background: "rgba(201,168,76,0.1)", marginBottom: "6px" }}>
                  <div style={{ height: "100%", width: `${(achievement.progress / achievement.max) * 100}%`, background: achievement.unlocked ? tierColors[achievement.tier] : "rgba(201,168,76,0.3)", transition: "width 0.6s ease" }} />
                </div>
                <div className="flex items-center justify-between">
                  <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", color: "rgba(240,230,211,0.3)" }}>{achievement.progress}/{achievement.max}</span>
                  {achievement.unlocked && achievement.unlockedDate ? (
                    <div className="flex items-center gap-1">
                      <Calendar size={9} style={{ color: "rgba(240,230,211,0.3)" }} />
                      <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", color: "rgba(240,230,211,0.3)" }}>{new Date(achievement.unlockedDate).toLocaleDateString()}</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1">
                      <Target size={9} style={{ color: "rgba(201,168,76,0.4)" }} />
                      <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", color: "rgba(201,168,76,0.4)" }}>In Progress</span>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p style={{ fontFamily: "'Cormorant SC', serif", fontSize: "14px", letterSpacing: "0.2em", color: "rgba(240,230,211,0.3)", textTransform: "uppercase" }}>No achievements found</p>
          </div>
        )}
      </div>

      {/* Achievement Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(13,10,7,0.92)", backdropFilter: "blur(8px)" }} onClick={() => setSelected(null)}>
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.3 }} onClick={(e) => e.stopPropagation()} style={{ background: "#141010", border: `1px solid ${selected.unlocked ? `${tierColors[selected.tier]}40` : "rgba(201,168,76,0.2)"}`, maxWidth: "420px", width: "100%", padding: "32px", position: "relative" }}>
              <button onClick={() => setSelected(null)} style={{ position: "absolute", top: "16px", right: "16px", background: "none", border: "none", color: "rgba(240,230,211,0.4)", cursor: "pointer" }}><X size={16} /></button>
              <div className="text-center mb-6">
                <div style={{ fontSize: "52px", marginBottom: "12px", filter: selected.unlocked ? "none" : "grayscale(1) opacity(0.4)" }}>{selected.emoji}</div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", fontWeight: 700, color: "#F0E6D3", marginBottom: "8px" }}>{selected.title}</div>
                <div className="flex items-center justify-center gap-3">
                  <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.2em", color: tierColors[selected.tier], textTransform: "uppercase", border: `1px solid ${tierColors[selected.tier]}50`, padding: "2px 8px" }}>{tierLabels[selected.tier]}</span>
                  <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "13px", color: "#C9A84C" }}>+{selected.points} points</span>
                </div>
              </div>
              <div className="h-px mb-5" style={{ background: `linear-gradient(to right, transparent, ${tierColors[selected.tier]}30, transparent)` }} />
              <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "13px", color: "rgba(240,230,211,0.65)", lineHeight: 1.8, marginBottom: "20px", textAlign: "center" }}>{selected.description}</p>
              <div style={{ marginBottom: "6px" }}>
                <div style={{ height: "4px", background: "rgba(201,168,76,0.1)" }}>
                  <div style={{ height: "100%", width: `${(selected.progress / selected.max) * 100}%`, background: selected.unlocked ? tierColors[selected.tier] : "rgba(201,168,76,0.3)" }} />
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "11px", color: "rgba(240,230,211,0.4)" }}>Progress: {selected.progress}/{selected.max}</span>
                {selected.unlocked && selected.unlockedDate && (
                  <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "11px", color: "rgba(240,230,211,0.4)" }}>Unlocked {new Date(selected.unlockedDate).toLocaleDateString()}</span>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
