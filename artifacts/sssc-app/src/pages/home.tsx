import { motion } from "framer-motion";
import { ArrowRight, Shield, Star, Users, Calendar, BookOpen, Lock } from "lucide-react";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.75, delay },
});

interface HomeProps { onNavigate: (page: string) => void; }

export default function Home({ onNavigate }: HomeProps) {
  return (
    <div style={{ backgroundColor: "#0D0A07", color: "#F0E6D3" }}>

      {/* ── HERO ── */}
      <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, #0D0A07 0%, #1a1208 50%, #0D0A07 100%)" }} />
        <div style={{ position: "absolute", inset: 0, opacity: 0.07, backgroundImage: "radial-gradient(circle at 20% 50%, #C9A84C 0%, transparent 50%), radial-gradient(circle at 80% 20%, #C9A84C 0%, transparent 40%)" }} />
        {/* Decorative lines */}
        <div style={{ position: "absolute", top: "10%", left: "5%", width: "1px", height: "120px", background: "linear-gradient(to bottom, transparent, rgba(201,168,76,0.35), transparent)" }} />
        <div style={{ position: "absolute", top: "10%", right: "5%", width: "1px", height: "120px", background: "linear-gradient(to bottom, transparent, rgba(201,168,76,0.35), transparent)" }} />
        <div style={{ position: "relative", zIndex: 2, maxWidth: "860px", margin: "0 auto", padding: "80px 40px", textAlign: "center" }}>
          <motion.div {...fadeUp(0.1)}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "14px", marginBottom: "28px" }}>
              <div style={{ height: "1px", width: "48px", background: "linear-gradient(to right, transparent, #C9A84C)" }} />
              <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.45em", color: "#C9A84C", textTransform: "uppercase" }}>Exclusively By Invitation</span>
              <div style={{ height: "1px", width: "48px", background: "linear-gradient(to left, transparent, #C9A84C)" }} />
            </div>
          </motion.div>
          <motion.h1 {...fadeUp(0.2)} style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(42px, 7vw, 88px)", fontWeight: 900, color: "#F0E6D3", lineHeight: 1.05, marginBottom: "28px", letterSpacing: "-0.01em" }}>
            Sultry Sarah's<br />
            <em style={{ color: "#C9A84C", fontStyle: "italic" }}>Social Club</em>
          </motion.h1>
          <motion.p {...fadeUp(0.3)} style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300, fontSize: "clamp(15px, 2vw, 18px)", color: "rgba(240,230,211,0.6)", lineHeight: 1.8, maxWidth: "560px", margin: "0 auto 44px" }}>
            An exclusive sanctuary where distinguished individuals gather for meaningful connections, curated experiences, and the finer pleasures of life.
          </motion.p>
          <motion.div {...fadeUp(0.4)} style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap" }}>
            <button onClick={() => onNavigate("dashboard")}
              style={{ padding: "16px 36px", background: "rgba(201,168,76,0.12)", border: "1px solid #C9A84C", color: "#C9A84C", fontFamily: "'Cormorant SC', serif", fontSize: "11px", letterSpacing: "0.28em", textTransform: "uppercase", cursor: "pointer", transition: "all 0.3s", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(201,168,76,0.22)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(201,168,76,0.12)")}>
              Request Membership <ArrowRight size={13} />
            </button>
            <button onClick={() => onNavigate("about")}
              style={{ padding: "16px 36px", background: "transparent", border: "1px solid rgba(240,230,211,0.18)", color: "rgba(240,230,211,0.6)", fontFamily: "'Cormorant SC', serif", fontSize: "11px", letterSpacing: "0.28em", textTransform: "uppercase", cursor: "pointer", transition: "all 0.3s" }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(240,230,211,0.4)"; e.currentTarget.style.color = "#F0E6D3"; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(240,230,211,0.18)"; e.currentTarget.style.color = "rgba(240,230,211,0.6)"; }}>
              Discover More
            </button>
          </motion.div>
        </div>
        {/* Scroll indicator */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
          style={{ position: "absolute", bottom: "36px", left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
          <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "8px", letterSpacing: "0.3em", color: "rgba(240,230,211,0.25)", textTransform: "uppercase" }}>Scroll</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            style={{ width: "1px", height: "40px", background: "linear-gradient(to bottom, rgba(201,168,76,0.5), transparent)" }} />
        </motion.div>
      </section>

      {/* ── ABOUT PREVIEW ── */}
      <section style={{ borderTop: "1px solid rgba(201,168,76,0.1)", borderBottom: "1px solid rgba(201,168,76,0.1)", background: "rgba(14,11,7,0.8)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "100px 40px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "center" }}>
          <motion.div {...fadeUp(0)}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
              <div style={{ height: "1px", width: "40px", background: "linear-gradient(to right, transparent, #C9A84C)" }} />
              <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.4em", color: "#C9A84C", textTransform: "uppercase" }}>Our Story</span>
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 3.5vw, 44px)", fontWeight: 800, color: "#F0E6D3", lineHeight: 1.2, marginBottom: "24px" }}>
              Where Sophistication Meets Desire
            </h2>
            <p style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300, fontSize: "14px", color: "rgba(240,230,211,0.55)", lineHeight: 1.9, marginBottom: "16px" }}>
              Founded on the premise that the most extraordinary connections happen in intimate, curated environments, Sultry Sarah's Social Club has been the premier destination for the discerning elite since its inception.
            </p>
            <p style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300, fontSize: "14px", color: "rgba(240,230,211,0.55)", lineHeight: 1.9, marginBottom: "32px" }}>
              Each experience is thoughtfully designed to transcend the ordinary — a space where authenticity, elegance, and meaningful connection flourish.
            </p>
            <button onClick={() => onNavigate("about")}
              style={{ display: "flex", alignItems: "center", gap: "8px", background: "none", border: "none", cursor: "pointer", fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.25em", color: "#C9A84C", textTransform: "uppercase", padding: "0", transition: "gap 0.2s" }}
              onMouseEnter={(e) => (e.currentTarget.style.gap = "14px")}
              onMouseLeave={(e) => (e.currentTarget.style.gap = "8px")}>
              Read Our Story <ArrowRight size={12} />
            </button>
          </motion.div>
          <motion.div {...fadeUp(0.15)}>
            <div style={{ position: "relative" }}>
              <div style={{ aspectRatio: "3/4", background: "rgba(24,21,15,0.8)", border: "1px solid rgba(201,168,76,0.2)", overflow: "hidden" }}>
                <img src="https://images.unsplash.com/photo-1519671282429-b8b8e5b1b4b6?w=600&q=80" alt="SSSC" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.6) saturate(0.7)" }} />
              </div>
              <div style={{ position: "absolute", bottom: "-20px", right: "-20px", width: "140px", height: "140px", border: "1px solid rgba(201,168,76,0.2)", background: "rgba(13,10,7,0.95)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "42px", color: "#C9A84C", fontWeight: 700, lineHeight: 1 }}>12+</div>
                <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.2em", color: "rgba(240,230,211,0.4)", textTransform: "uppercase", marginTop: "6px", textAlign: "center" }}>Years of<br />Excellence</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── TRUST / STATS ── */}
      <section style={{ background: "rgba(201,168,76,0.04)", borderBottom: "1px solid rgba(201,168,76,0.08)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "80px 40px" }}>
          <motion.div {...fadeUp(0)} style={{ textAlign: "center", marginBottom: "60px" }}>
            <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.4em", color: "#C9A84C", textTransform: "uppercase" }}>By The Numbers</span>
          </motion.div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1px", background: "rgba(201,168,76,0.1)" }}>
            {[
              { num: "2,400+", label: "Exclusive Members", icon: Users },
              { num: "180+", label: "Curated Events Yearly", icon: Calendar },
              { num: "98%", label: "Member Satisfaction", icon: Star },
              { num: "100%", label: "Verified & Vetted", icon: Shield },
            ].map(({ num, label, icon: Icon }, i) => (
              <motion.div key={label} {...fadeUp(i * 0.08)}
                style={{ padding: "48px 32px", background: "#0D0A07", textAlign: "center" }}>
                <Icon size={18} style={{ color: "rgba(201,168,76,0.4)", marginBottom: "16px" }} />
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "44px", fontWeight: 700, color: "#C9A84C", lineHeight: 1, marginBottom: "10px" }}>{num}</div>
                <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.25em", color: "rgba(240,230,211,0.35)", textTransform: "uppercase" }}>{label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EVENTS PREVIEW ── */}
      <section style={{ borderBottom: "1px solid rgba(201,168,76,0.1)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "100px 40px" }}>
          <motion.div {...fadeUp(0)} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "52px", flexWrap: "wrap", gap: "20px" }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
                <div style={{ height: "1px", width: "40px", background: "linear-gradient(to right, transparent, #C9A84C)" }} />
                <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.4em", color: "#C9A84C", textTransform: "uppercase" }}>Calendar</span>
              </div>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 3.5vw, 42px)", fontWeight: 800, color: "#F0E6D3", lineHeight: 1.2 }}>Upcoming Events</h2>
            </div>
            <button onClick={() => onNavigate("events")}
              style={{ display: "flex", alignItems: "center", gap: "8px", background: "none", border: "1px solid rgba(201,168,76,0.3)", cursor: "pointer", fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.22em", color: "rgba(240,230,211,0.55)", textTransform: "uppercase", padding: "10px 20px", transition: "all 0.25s" }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#C9A84C"; e.currentTarget.style.color = "#C9A84C"; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.3)"; e.currentTarget.style.color = "rgba(240,230,211,0.55)"; }}>
              View All <ArrowRight size={11} />
            </button>
          </motion.div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
            {[
              { title: "Midnight Masquerade", date: "May 15", category: "Soirée", img: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=500&q=80", price: "$40" },
              { title: "Elite Networking Mixer", date: "May 20", category: "Networking", img: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=500&q=80", price: "$25" },
              { title: "Private Couples Retreat", date: "May 25", category: "Private", img: "https://images.unsplash.com/photo-1555244162-803834f70033?w=500&q=80", price: "$150" },
            ].map((ev, i) => (
              <motion.div key={ev.title} {...fadeUp(i * 0.1)}
                onClick={() => onNavigate("events")}
                style={{ cursor: "pointer", border: "1px solid rgba(201,168,76,0.12)", overflow: "hidden", background: "rgba(20,17,11,0.8)", transition: "all 0.3s" }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.35)"; e.currentTarget.style.boxShadow = "0 8px 32px rgba(0,0,0,0.35)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.12)"; e.currentTarget.style.boxShadow = "none"; }}>
                <div style={{ height: "200px", overflow: "hidden", position: "relative" }}>
                  <img src={ev.img} alt={ev.title} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.55) saturate(0.7)", transition: "transform 0.5s ease" }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")} />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(20,17,11,0.85) 0%, transparent 60%)" }} />
                  <div style={{ position: "absolute", top: "14px", right: "14px", fontFamily: "'Playfair Display', serif", fontSize: "18px", color: "#C9A84C", fontWeight: 700 }}>{ev.price}</div>
                </div>
                <div style={{ padding: "20px" }}>
                  <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.2em", color: "rgba(201,168,76,0.55)", textTransform: "uppercase", marginBottom: "8px" }}>{ev.date} · {ev.category}</div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "17px", fontWeight: 600, color: "#F0E6D3" }}>{ev.title}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MEMBERSHIP TIERS ── */}
      <section style={{ background: "rgba(14,11,7,0.9)", borderBottom: "1px solid rgba(201,168,76,0.1)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "100px 40px" }}>
          <motion.div {...fadeUp(0)} style={{ textAlign: "center", marginBottom: "60px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "14px", marginBottom: "16px" }}>
              <div style={{ height: "1px", width: "48px", background: "linear-gradient(to right, transparent, #C9A84C)" }} />
              <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.4em", color: "#C9A84C", textTransform: "uppercase" }}>Membership</span>
              <div style={{ height: "1px", width: "48px", background: "linear-gradient(to left, transparent, #C9A84C)" }} />
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 3.5vw, 44px)", fontWeight: 800, color: "#F0E6D3", lineHeight: 1.2, marginBottom: "14px" }}>Choose Your Distinction</h2>
            <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "14px", color: "rgba(240,230,211,0.45)", maxWidth: "440px", margin: "0 auto", lineHeight: 1.8 }}>Each tier unlocks a deeper level of access, privilege, and connection within our exclusive community.</p>
          </motion.div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
            {[
              { tier: "Socialite", price: "$49", color: "#9CA3AF", desc: "Begin your journey into our world of curated elegance and refined social experiences.", features: ["Member Directory Access", "Browse All Events", "3 Event Registrations/mo", "Community Messaging", "Basic Profile"] },
              { tier: "Mainstay", price: "$99", color: "#C9A84C", desc: "The heartbeat of our community — full access to every experience we have to offer.", features: ["Everything in Socialite", "Unlimited Events", "Priority Reservations", "Verified Badge", "Analytics Dashboard", "Exclusive Lounge Access"], featured: true },
              { tier: "Elite", price: "$199", color: "#E5E4E2", desc: "The pinnacle of membership. Reserved for our most distinguished and discerning patrons.", features: ["Everything in Mainstay", "VIP Event Access", "Personal Concierge", "Founders Circle", "Quarterly Private Dinner", "Bespoke Matchmaking"] },
            ].map((m, i) => (
              <motion.div key={m.tier} {...fadeUp(i * 0.1)}
                style={{ padding: "36px 28px", border: `1px solid ${m.featured ? "#C9A84C" : "rgba(201,168,76,0.13)"}`, background: m.featured ? "rgba(201,168,76,0.05)" : "rgba(18,15,10,0.7)", position: "relative", transition: "all 0.3s" }}
                onMouseEnter={(e) => { e.currentTarget.style.boxShadow = "0 12px 40px rgba(0,0,0,0.4)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "none"; }}>
                {m.featured && (
                  <div style={{ position: "absolute", top: "-1px", left: "50%", transform: "translateX(-50%)", background: "#C9A84C", padding: "4px 16px", fontFamily: "'Cormorant SC', serif", fontSize: "8px", letterSpacing: "0.25em", color: "#0D0A07", textTransform: "uppercase", whiteSpace: "nowrap" }}>Most Popular</div>
                )}
                <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.3em", color: m.color, textTransform: "uppercase", marginBottom: "16px" }}>{m.tier}</div>
                <div style={{ display: "flex", alignItems: "baseline", gap: "4px", marginBottom: "12px" }}>
                  <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "40px", fontWeight: 700, color: m.color, lineHeight: 1 }}>{m.price}</span>
                  <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "11px", color: "rgba(240,230,211,0.35)" }}>/month</span>
                </div>
                <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "12px", color: "rgba(240,230,211,0.45)", lineHeight: 1.7, marginBottom: "24px", minHeight: "52px" }}>{m.desc}</p>
                <div style={{ height: "1px", background: "rgba(201,168,76,0.1)", marginBottom: "24px" }} />
                {m.features.map((f) => (
                  <div key={f} style={{ display: "flex", gap: "10px", alignItems: "flex-start", marginBottom: "10px" }}>
                    <div style={{ width: "14px", height: "14px", flexShrink: 0, border: `1px solid ${m.color}50`, display: "flex", alignItems: "center", justifyContent: "center", marginTop: "1px" }}>
                      <div style={{ width: "6px", height: "6px", background: m.color, opacity: 0.7 }} />
                    </div>
                    <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "12px", color: "rgba(240,230,211,0.5)", lineHeight: 1.5 }}>{f}</span>
                  </div>
                ))}
                <button onClick={() => onNavigate("dashboard")} style={{ width: "100%", marginTop: "28px", padding: "13px", border: `1px solid ${m.featured ? "#C9A84C" : "rgba(201,168,76,0.25)"}`, background: m.featured ? "rgba(201,168,76,0.12)" : "transparent", color: m.featured ? "#C9A84C" : "rgba(240,230,211,0.45)", fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.22em", textTransform: "uppercase", cursor: "pointer", transition: "all 0.25s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(201,168,76,0.2)")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = m.featured ? "rgba(201,168,76,0.12)" : "transparent")}>
                  Select {m.tier}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── THE VAULT ── */}
      <section style={{ borderBottom: "1px solid rgba(201,168,76,0.1)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "100px 40px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "center" }}>
          <motion.div {...fadeUp(0)}>
            <div style={{ position: "relative", border: "1px solid rgba(201,168,76,0.2)", padding: "40px", background: "rgba(18,15,10,0.7)" }}>
              <div style={{ position: "absolute", top: "-12px", left: "24px", background: "#0D0A07", padding: "0 10px" }}>
                <Lock size={14} style={{ color: "#C9A84C" }} />
              </div>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: "48px", marginBottom: "16px" }}>🔐</div>
                <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.3em", color: "rgba(201,168,76,0.5)", textTransform: "uppercase", marginBottom: "16px" }}>Members Only</div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", color: "#F0E6D3", marginBottom: "12px" }}>The Vault</div>
                <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "12px", color: "rgba(240,230,211,0.4)", lineHeight: 1.7 }}>Exclusive content, private galleries, and curated media available only to verified members.</p>
                <div style={{ height: "1px", background: "rgba(201,168,76,0.1)", margin: "20px 0" }} />
                {["Private Photography", "Member Exclusives", "Event Recordings", "Curated Collections"].map((item) => (
                  <div key={item} style={{ padding: "8px 0", fontFamily: "'Montserrat', sans-serif", fontSize: "12px", color: "rgba(240,230,211,0.4)", borderBottom: "1px solid rgba(201,168,76,0.06)", display: "flex", alignItems: "center", gap: "8px" }}>
                    <div style={{ width: "4px", height: "4px", background: "#C9A84C", opacity: 0.5 }} />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
          <motion.div {...fadeUp(0.15)}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
              <div style={{ height: "1px", width: "40px", background: "linear-gradient(to right, transparent, #C9A84C)" }} />
              <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.4em", color: "#C9A84C", textTransform: "uppercase" }}>The Vault</span>
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 3.5vw, 42px)", fontWeight: 800, color: "#F0E6D3", lineHeight: 1.2, marginBottom: "20px" }}>Private Content,<br />Exclusively Yours</h2>
            <p style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300, fontSize: "14px", color: "rgba(240,230,211,0.5)", lineHeight: 1.9, marginBottom: "32px" }}>The Vault is our most intimate offering — a curated library of exclusive content accessible only to verified members. Photography, video, stories, and collections that exist nowhere else.</p>
            <button onClick={() => onNavigate("dashboard")}
              style={{ display: "flex", alignItems: "center", gap: "8px", background: "none", border: "none", cursor: "pointer", fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.25em", color: "#C9A84C", textTransform: "uppercase", padding: "0" }}
              onMouseEnter={(e) => (e.currentTarget.style.gap = "14px")}
              onMouseLeave={(e) => (e.currentTarget.style.gap = "8px")}>
              Access The Vault <ArrowRight size={12} />
            </button>
          </motion.div>
        </div>
      </section>

      {/* ── LIBRARY ── */}
      <section style={{ background: "rgba(14,11,7,0.9)", borderBottom: "1px solid rgba(201,168,76,0.1)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "100px 40px" }}>
          <motion.div {...fadeUp(0)} style={{ textAlign: "center", marginBottom: "56px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "14px", marginBottom: "16px" }}>
              <div style={{ height: "1px", width: "48px", background: "linear-gradient(to right, transparent, #C9A84C)" }} />
              <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.4em", color: "#C9A84C", textTransform: "uppercase" }}>The Library</span>
              <div style={{ height: "1px", width: "48px", background: "linear-gradient(to left, transparent, #C9A84C)" }} />
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 3.5vw, 44px)", fontWeight: 800, color: "#F0E6D3", lineHeight: 1.2 }}>Curated Resources</h2>
          </motion.div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px" }}>
            {[
              { icon: "📖", title: "Etiquette Guides", desc: "Mastering the art of refined social conduct in every setting." },
              { icon: "🍷", title: "Wine & Spirits", desc: "Expert selections and pairing guides from master sommeliers." },
              { icon: "✈️", title: "Travel Curations", desc: "Handpicked destinations and private travel experiences worldwide." },
              { icon: BookOpen, title: "Member Stories", desc: "Intimate narratives and experiences shared by our community." },
            ].map((item, i) => (
              <motion.div key={typeof item.icon === "string" ? item.icon : i} {...fadeUp(i * 0.08)}
                style={{ padding: "28px 22px", border: "1px solid rgba(201,168,76,0.1)", background: "rgba(18,15,10,0.7)", transition: "all 0.3s", cursor: "pointer" }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.3)"; e.currentTarget.style.background = "rgba(24,21,15,0.9)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.1)"; e.currentTarget.style.background = "rgba(18,15,10,0.7)"; }}>
                <div style={{ fontSize: "28px", marginBottom: "16px" }}>{typeof item.icon === "string" ? item.icon : <BookOpen size={28} style={{ color: "#C9A84C" }} />}</div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px", color: "#F0E6D3", marginBottom: "10px" }}>{item.title}</div>
                <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "12px", color: "rgba(240,230,211,0.42)", lineHeight: 1.7 }}>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(201,168,76,0.07) 0%, transparent 60%)" }} />
        <div style={{ position: "relative", maxWidth: "800px", margin: "0 auto", padding: "120px 40px", textAlign: "center" }}>
          <motion.div {...fadeUp(0)}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "14px", marginBottom: "24px" }}>
              <div style={{ height: "1px", width: "60px", background: "linear-gradient(to right, transparent, #C9A84C)" }} />
              <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.45em", color: "#C9A84C", textTransform: "uppercase" }}>Join Us</span>
              <div style={{ height: "1px", width: "60px", background: "linear-gradient(to left, transparent, #C9A84C)" }} />
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 5vw, 56px)", fontWeight: 900, color: "#F0E6D3", lineHeight: 1.1, marginBottom: "20px" }}>
              Begin Your<br /><em style={{ color: "#C9A84C" }}>Extraordinary</em> Journey
            </h2>
            <p style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300, fontSize: "15px", color: "rgba(240,230,211,0.5)", lineHeight: 1.8, marginBottom: "44px", maxWidth: "500px", margin: "0 auto 44px" }}>
              Membership is by invitation and application only. Join the distinguished few who have discovered what extraordinary truly means.
            </p>
            <div style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap" }}>
              <button onClick={() => onNavigate("dashboard")}
                style={{ padding: "16px 40px", background: "rgba(201,168,76,0.12)", border: "1px solid #C9A84C", color: "#C9A84C", fontFamily: "'Cormorant SC', serif", fontSize: "11px", letterSpacing: "0.28em", textTransform: "uppercase", cursor: "pointer", transition: "all 0.3s" }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(201,168,76,0.22)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(201,168,76,0.12)")}>
                Apply for Membership
              </button>
              <button onClick={() => onNavigate("contact")}
                style={{ padding: "16px 40px", background: "transparent", border: "1px solid rgba(240,230,211,0.18)", color: "rgba(240,230,211,0.55)", fontFamily: "'Cormorant SC', serif", fontSize: "11px", letterSpacing: "0.28em", textTransform: "uppercase", cursor: "pointer", transition: "all 0.3s" }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(240,230,211,0.4)"; e.currentTarget.style.color = "#F0E6D3"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(240,230,211,0.18)"; e.currentTarget.style.color = "rgba(240,230,211,0.55)"; }}>
                Get In Touch
              </button>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
