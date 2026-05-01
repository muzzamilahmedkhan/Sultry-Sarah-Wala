import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const fadeUp = (delay = 0) => ({ initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.7, delay } });

interface AboutProps { onNavigate: (page: string) => void; }

export default function About({ onNavigate }: AboutProps) {
  return (
    <div style={{ backgroundColor: "#0D0A07", color: "#F0E6D3" }}>
      {/* Header */}
      <div style={{ borderBottom: "1px solid rgba(201,168,76,0.1)", background: "rgba(14,11,7,0.8)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "80px 40px 64px" }}>
          <motion.div {...fadeUp(0)}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
              <div style={{ height: "1px", width: "40px", background: "linear-gradient(to right, transparent, #C9A84C)" }} />
              <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.4em", color: "#C9A84C", textTransform: "uppercase" }}>Our Story</span>
            </div>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 900, color: "#F0E6D3", lineHeight: 1.05, marginBottom: "20px" }}>About SSSC</h1>
            <p style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300, fontSize: "16px", color: "rgba(240,230,211,0.5)", maxWidth: "520px", lineHeight: 1.8 }}>Twelve years of curating extraordinary experiences for the world's most discerning individuals.</p>
          </motion.div>
        </div>
      </div>

      {/* LEGACY */}
      <section style={{ borderBottom: "1px solid rgba(201,168,76,0.1)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "100px 40px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "center" }}>
          <motion.div {...fadeUp(0)}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
              <div style={{ height: "1px", width: "40px", background: "linear-gradient(to right, transparent, #C9A84C)" }} />
              <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.4em", color: "#C9A84C", textTransform: "uppercase" }}>Legacy</span>
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(26px, 3vw, 40px)", fontWeight: 800, color: "#F0E6D3", lineHeight: 1.2, marginBottom: "24px" }}>A Legacy Born of Desire for the Extraordinary</h2>
            <p style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300, fontSize: "14px", color: "rgba(240,230,211,0.55)", lineHeight: 1.9, marginBottom: "16px" }}>Sultry Sarah's Social Club was founded in 2012 by Sarah Evelyn Harrington — a visionary socialite who believed that the most meaningful human connections happen not in crowded bars or digital feeds, but in intimate, beautifully curated environments.</p>
            <p style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300, fontSize: "14px", color: "rgba(240,230,211,0.55)", lineHeight: 1.9 }}>What began as a series of private salons in her Los Angeles home grew into one of the most exclusive private social clubs in North America, welcoming over 2,400 carefully vetted members from every corner of excellence.</p>
          </motion.div>
          <motion.div {...fadeUp(0.15)}>
            <div style={{ position: "relative" }}>
              <div style={{ aspectRatio: "4/5", border: "1px solid rgba(201,168,76,0.2)", overflow: "hidden" }}>
                <img src="https://images.unsplash.com/photo-1519671282429-b8b8e5b1b4b6?w=600&q=80" alt="Legacy" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.55) saturate(0.7)" }} />
              </div>
              <div style={{ position: "absolute", bottom: "-20px", left: "-20px", padding: "24px", background: "rgba(13,10,7,0.97)", border: "1px solid rgba(201,168,76,0.2)" }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "32px", color: "#C9A84C", fontWeight: 700, lineHeight: 1 }}>2012</div>
                <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.2em", color: "rgba(240,230,211,0.35)", textTransform: "uppercase", marginTop: "4px" }}>Founded</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* HERITAGE / TIMELINE */}
      <section style={{ background: "rgba(14,11,7,0.9)", borderBottom: "1px solid rgba(201,168,76,0.1)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "100px 40px" }}>
          <motion.div {...fadeUp(0)} style={{ marginBottom: "60px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
              <div style={{ height: "1px", width: "40px", background: "linear-gradient(to right, transparent, #C9A84C)" }} />
              <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.4em", color: "#C9A84C", textTransform: "uppercase" }}>Heritage</span>
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(26px, 3vw, 40px)", fontWeight: 800, color: "#F0E6D3", lineHeight: 1.2 }}>Our Journey Through Time</h2>
          </motion.div>
          <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", left: "120px", top: 0, bottom: 0, width: "1px", background: "linear-gradient(to bottom, transparent, rgba(201,168,76,0.3), transparent)" }} />
            {[
              { year: "2012", title: "The First Salon", desc: "Sarah hosts 12 guests in her Bel-Air home for an evening of curated conversation, fine wine, and meaningful connection. The seed of SSSC is planted." },
              { year: "2014", title: "By Invitation Only", desc: "Word spreads through Los Angeles social circles. A formal membership structure is established, with an invitation-only policy to preserve intimacy." },
              { year: "2016", title: "The Mansion Opens", desc: "SSSC acquires its iconic Bel-Air mansion — a dedicated sanctuary for members with private event spaces, lounges, and The Vault." },
              { year: "2019", title: "National Expansion", desc: "Chapters open in New York, Miami, and Chicago, bringing the SSSC experience to discerning members across America." },
              { year: "2022", title: "Digital Sanctuary", desc: "The SSSC digital platform launches, allowing members to connect, browse events, and access The Vault from anywhere in the world." },
              { year: "2024", title: "2,400 Members Strong", desc: "Today SSSC is home to over 2,400 extraordinary individuals, and continues to grow — one carefully considered invitation at a time." },
            ].map((item, i) => (
              <motion.div key={item.year} {...fadeUp(i * 0.08)}
                style={{ display: "flex", gap: "0", marginBottom: "36px", alignItems: "flex-start" }}>
                <div style={{ width: "120px", flexShrink: 0, textAlign: "right", paddingRight: "32px" }}>
                  <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", color: "#C9A84C", fontWeight: 700 }}>{item.year}</span>
                </div>
                <div style={{ paddingLeft: "32px", paddingTop: "4px", flex: 1 }}>
                  <div style={{ width: "10px", height: "10px", border: "1px solid #C9A84C", background: "#0D0A07", position: "absolute", left: "115px", marginTop: "3px" }} />
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "17px", fontWeight: 600, color: "#F0E6D3", marginBottom: "8px" }}>{item.title}</div>
                  <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "13px", color: "rgba(240,230,211,0.48)", lineHeight: 1.7 }}>{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section style={{ borderBottom: "1px solid rgba(201,168,76,0.1)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "100px 40px" }}>
          <motion.div {...fadeUp(0)} style={{ textAlign: "center", marginBottom: "60px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "14px", marginBottom: "16px" }}>
              <div style={{ height: "1px", width: "48px", background: "linear-gradient(to right, transparent, #C9A84C)" }} />
              <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.4em", color: "#C9A84C", textTransform: "uppercase" }}>Values</span>
              <div style={{ height: "1px", width: "48px", background: "linear-gradient(to left, transparent, #C9A84C)" }} />
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(26px, 3vw, 40px)", fontWeight: 800, color: "#F0E6D3", lineHeight: 1.2 }}>What We Stand For</h2>
          </motion.div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
            {[
              { icon: "🌹", title: "Authenticity", desc: "We cultivate spaces where genuine expression is not only welcomed but celebrated. No masks — unless it's a masquerade." },
              { icon: "🔒", title: "Discretion", desc: "What happens within our walls stays within our walls. Privacy is not a feature — it's a foundation." },
              { icon: "✨", title: "Excellence", desc: "Every detail, every experience, every connection is crafted to the highest standard of refinement." },
              { icon: "🤝", title: "Connection", desc: "We believe meaningful human connection is the most profound luxury available to us." },
              { icon: "👑", title: "Distinction", desc: "We honor individuality and the unique qualities that make each of our members extraordinary." },
              { icon: "💫", title: "Curation", desc: "Nothing here is accidental. Every member, event, and experience is thoughtfully selected." },
            ].map((v, i) => (
              <motion.div key={v.title} {...fadeUp(i * 0.08)}
                style={{ padding: "32px 28px", border: "1px solid rgba(201,168,76,0.1)", background: "rgba(18,15,10,0.7)", transition: "all 0.3s" }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.28)"; e.currentTarget.style.background = "rgba(24,21,15,0.9)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.1)"; e.currentTarget.style.background = "rgba(18,15,10,0.7)"; }}>
                <div style={{ fontSize: "32px", marginBottom: "16px" }}>{v.icon}</div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: 600, color: "#F0E6D3", marginBottom: "12px" }}>{v.title}</div>
                <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "13px", color: "rgba(240,230,211,0.45)", lineHeight: 1.7 }}>{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section style={{ background: "rgba(14,11,7,0.9)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "100px 40px" }}>
          <motion.div {...fadeUp(0)} style={{ marginBottom: "60px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
              <div style={{ height: "1px", width: "40px", background: "linear-gradient(to right, transparent, #C9A84C)" }} />
              <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.4em", color: "#C9A84C", textTransform: "uppercase" }}>Services</span>
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(26px, 3vw, 40px)", fontWeight: 800, color: "#F0E6D3", lineHeight: 1.2, marginBottom: "14px" }}>What We Offer</h2>
            <p style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300, fontSize: "14px", color: "rgba(240,230,211,0.45)", maxWidth: "480px", lineHeight: 1.8 }}>A comprehensive suite of curated services designed to enrich every dimension of your social life.</p>
          </motion.div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            {[
              { title: "Curated Events", desc: "From intimate dinner parties to grand masquerades — 180+ exclusive events per year, each designed for meaningful connection.", tag: "Events" },
              { title: "Concierge Matchmaking", desc: "Our team personally facilitates introductions between members whose personalities, interests, and desires align.", tag: "Elite" },
              { title: "Private Member Lounge", desc: "A permanent physical space for members to gather, work, and connect in total privacy and uncompromised comfort.", tag: "Members" },
              { title: "The Vault Access", desc: "An exclusive digital library of private photography, curated content, and member-created media unavailable elsewhere.", tag: "Members" },
              { title: "Travel Experiences", desc: "Bespoke group travel experiences to destinations around the world, exclusively for SSSC members.", tag: "Elite" },
              { title: "Wellness & Retreats", desc: "Quarterly wellness retreats combining luxury accommodation, mindfulness, and the intimacy of our community.", tag: "Mainstay" },
            ].map((s, i) => (
              <motion.div key={s.title} {...fadeUp(i * 0.07)}
                style={{ padding: "28px", border: "1px solid rgba(201,168,76,0.1)", display: "flex", gap: "20px", background: "rgba(18,15,10,0.6)", transition: "all 0.3s" }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.25)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.1)"; }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "10px" }}>
                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "17px", fontWeight: 600, color: "#F0E6D3" }}>{s.title}</div>
                    <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "8px", letterSpacing: "0.18em", color: "rgba(201,168,76,0.55)", border: "1px solid rgba(201,168,76,0.2)", padding: "2px 8px", textTransform: "uppercase", flexShrink: 0, marginLeft: "12px" }}>{s.tag}</span>
                  </div>
                  <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "13px", color: "rgba(240,230,211,0.45)", lineHeight: 1.7 }}>{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <motion.div {...fadeUp(0.2)} style={{ marginTop: "56px", textAlign: "center" }}>
            <button onClick={() => onNavigate("contact")}
              style={{ padding: "16px 40px", background: "rgba(201,168,76,0.1)", border: "1px solid #C9A84C", color: "#C9A84C", fontFamily: "'Cormorant SC', serif", fontSize: "11px", letterSpacing: "0.28em", textTransform: "uppercase", cursor: "pointer", transition: "all 0.3s" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(201,168,76,0.2)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(201,168,76,0.1)")}>
              Enquire About Membership <ArrowRight size={12} style={{ display: "inline", marginLeft: "8px" }} />
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
