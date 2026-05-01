import { motion } from "framer-motion";
import { Linkedin } from "lucide-react";

const fadeUp = (delay = 0) => ({ initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.7, delay } });

const BOARD = [
  { name: "Sarah Evelyn Harrington", role: "Founder & Chairwoman", bio: "The visionary force behind SSSC. Sarah brings 20 years of expertise in luxury hospitality, social curation, and creating transformative experiences for high-net-worth individuals.", img: "https://picsum.photos/seed/sarah-h/400/500" },
  { name: "Dr. Jonathan Ashworth", role: "Chief Executive Officer", bio: "A former Goldman Sachs partner with a passion for community building. Jonathan oversees all operations and strategic direction of the club.", img: "https://picsum.photos/seed/jonathan/400/500" },
  { name: "Isabelle Fontaine", role: "Director of Experiences", bio: "A French-born event designer who has curated gatherings for royalty, celebrities, and world leaders. Isabelle ensures every SSSC event is unforgettable.", img: "https://picsum.photos/seed/isabelle/400/500" },
  { name: "Marcus Wellington", role: "Director of Membership", bio: "Marcus manages the delicate art of member vetting and introduction, ensuring every addition to our community elevates the collective.", img: "https://picsum.photos/seed/marcus-w/400/500" },
  { name: "Dr. Amara Osei", role: "Chief Wellness Officer", bio: "A renowned psychologist and intimacy expert who guides our approach to meaningful connection, emotional safety, and member wellbeing.", img: "https://picsum.photos/seed/amara/400/500" },
  { name: "Richard Castellano", role: "Chief Privacy Officer", bio: "A cybersecurity expert and former intelligence officer who ensures the absolute discretion and security of every member's experience and data.", img: "https://picsum.photos/seed/richard/400/500" },
];

export default function Board() {
  return (
    <div style={{ backgroundColor: "#0D0A07", color: "#F0E6D3" }}>
      <div style={{ borderBottom: "1px solid rgba(201,168,76,0.1)", background: "rgba(14,11,7,0.8)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "80px 40px 64px" }}>
          <motion.div {...fadeUp(0)}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
              <div style={{ height: "1px", width: "40px", background: "linear-gradient(to right, transparent, #C9A84C)" }} />
              <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.4em", color: "#C9A84C", textTransform: "uppercase" }}>Leadership</span>
            </div>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 900, color: "#F0E6D3", lineHeight: 1.05, marginBottom: "16px" }}>Board of Directors</h1>
            <p style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300, fontSize: "16px", color: "rgba(240,230,211,0.5)", maxWidth: "520px", lineHeight: 1.8 }}>The extraordinary minds who shape the vision, values, and direction of Sultry Sarah's Social Club.</p>
          </motion.div>
        </div>
      </div>

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "64px 40px 80px" }}>
        {/* Featured: Founder */}
        <motion.div {...fadeUp(0)} style={{ marginBottom: "64px", display: "grid", gridTemplateColumns: "340px 1fr", gap: "56px", alignItems: "center", border: "1px solid rgba(201,168,76,0.2)", background: "rgba(18,15,10,0.8)", overflow: "hidden" }}>
          <div style={{ height: "420px", overflow: "hidden" }}>
            <img src={BOARD[0].img} alt={BOARD[0].name} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.6) saturate(0.7)" }} />
          </div>
          <div style={{ padding: "0 40px 40px 0" }}>
            <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.3em", color: "#C9A84C", textTransform: "uppercase", marginBottom: "16px" }}>Founder</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 3vw, 36px)", fontWeight: 800, color: "#F0E6D3", lineHeight: 1.2, marginBottom: "12px" }}>{BOARD[0].name}</h2>
            <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "12px", letterSpacing: "0.18em", color: "rgba(201,168,76,0.7)", marginBottom: "20px" }}>{BOARD[0].role}</div>
            <div style={{ height: "1px", background: "linear-gradient(to right, rgba(201,168,76,0.3), transparent)", marginBottom: "20px" }} />
            <p style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300, fontSize: "14px", color: "rgba(240,230,211,0.55)", lineHeight: 1.9 }}>{BOARD[0].bio}</p>
            <p style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300, fontSize: "14px", color: "rgba(240,230,211,0.45)", lineHeight: 1.9, marginTop: "14px" }}>
              "I founded SSSC because I believed the world needed more spaces where extraordinary people could meet, connect, and simply be themselves — without judgment, without pretense, without limits."
            </p>
            <div style={{ marginTop: "24px", display: "flex", gap: "10px" }}>
              <div style={{ width: "34px", height: "34px", border: "1px solid rgba(201,168,76,0.25)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                <Linkedin size={13} style={{ color: "rgba(201,168,76,0.6)" }} />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "20px" }}>
          {BOARD.slice(1).map((member, i) => (
            <motion.div key={member.name} {...fadeUp(i * 0.08)}
              style={{ border: "1px solid rgba(201,168,76,0.12)", background: "rgba(18,15,10,0.7)", overflow: "hidden", transition: "all 0.3s" }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.32)"; e.currentTarget.style.boxShadow = "0 8px 32px rgba(0,0,0,0.3)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.12)"; e.currentTarget.style.boxShadow = "none"; }}>
              <div style={{ height: "240px", overflow: "hidden", position: "relative" }}>
                <img src={member.img} alt={member.name} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.6) saturate(0.7)", transition: "transform 0.5s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(18,15,10,0.85) 0%, transparent 60%)" }} />
              </div>
              <div style={{ padding: "24px" }}>
                <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.22em", color: "rgba(201,168,76,0.55)", textTransform: "uppercase", marginBottom: "8px" }}>{member.role}</div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: 600, color: "#F0E6D3", marginBottom: "12px" }}>{member.name}</div>
                <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "12.5px", color: "rgba(240,230,211,0.48)", lineHeight: 1.7 }}>{member.bio}</p>
                <div style={{ marginTop: "16px", paddingTop: "16px", borderTop: "1px solid rgba(201,168,76,0.08)" }}>
                  <div style={{ width: "30px", height: "30px", border: "1px solid rgba(201,168,76,0.2)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                    <Linkedin size={11} style={{ color: "rgba(201,168,76,0.5)" }} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
