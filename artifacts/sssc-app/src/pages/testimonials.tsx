import { motion } from "framer-motion";

const fadeUp = (delay = 0) => ({ initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.7, delay } });

const TESTIMONIALS = [
  { name: "Alexandra Sterling", role: "Elite Member · New York", quote: "SSSC changed my entire perception of what social connection can be. The events are unlike anything I have experienced, and the people I've met here have become genuine lifelong friends — and more.", img: "https://picsum.photos/seed/alexandra/200/200", since: "2021" },
  { name: "Dr. Marcus Laurent", role: "Mainstay Member · Los Angeles", quote: "As a physician with a demanding schedule, I was skeptical. But from the moment I attended my first event, I knew this was different. The curation is impeccable. The discretion absolute. The connections real.", img: "https://picsum.photos/seed/marcus-l/200/200", since: "2022" },
  { name: "Sophia Vandenberg", role: "Elite Member · Miami", quote: "I have belonged to exclusive clubs in five countries. SSSC is the only one that felt like home. Sarah has created something that cannot be replicated — a true sanctuary.", img: "https://picsum.photos/seed/sophia-v/200/200", since: "2020" },
  { name: "James Richardson", role: "Socialite Member · Chicago", quote: "The events alone are worth ten times the membership fee. I've attended 23 events this year, and every single one exceeded my expectations. The Masquerade in April was simply transcendent.", img: "https://picsum.photos/seed/james-r/200/200", since: "2023" },
  { name: "Victoria Chen", role: "Elite Member · San Francisco", quote: "I came for the events and stayed for the community. SSSC has given me a tribe of like-minded, emotionally intelligent people who have enriched my life beyond words.", img: "https://picsum.photos/seed/victoria-c/200/200", since: "2021" },
  { name: "Alexander Fontaine", role: "Mainstay Member · Boston", quote: "The privacy and discretion maintained by this club is unparalleled. I can be entirely myself, explore genuine connection, and return to my professional life renewed. It is extraordinary.", img: "https://picsum.photos/seed/alex-f/200/200", since: "2022" },
];

export default function Testimonials() {
  return (
    <div style={{ backgroundColor: "#0D0A07", color: "#F0E6D3" }}>
      <div style={{ borderBottom: "1px solid rgba(201,168,76,0.1)", background: "rgba(14,11,7,0.8)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "80px 40px 64px" }}>
          <motion.div {...fadeUp(0)}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
              <div style={{ height: "1px", width: "40px", background: "linear-gradient(to right, transparent, #C9A84C)" }} />
              <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.4em", color: "#C9A84C", textTransform: "uppercase" }}>Member Voices</span>
            </div>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 900, color: "#F0E6D3", lineHeight: 1.05, marginBottom: "16px" }}>Testimonials</h1>
            <p style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300, fontSize: "16px", color: "rgba(240,230,211,0.5)", maxWidth: "480px", lineHeight: 1.8 }}>In their own words — the experiences of those who call SSSC home.</p>
          </motion.div>
        </div>
      </div>

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "64px 40px 80px" }}>
        {/* Featured */}
        <motion.div {...fadeUp(0)} style={{ marginBottom: "56px", padding: "56px", background: "rgba(201,168,76,0.04)", border: "1px solid rgba(201,168,76,0.22)", position: "relative" }}>
          <div style={{ fontSize: "80px", color: "rgba(201,168,76,0.12)", fontFamily: "'Playfair Display', serif", position: "absolute", top: "20px", left: "40px", lineHeight: 1 }}>"</div>
          <div style={{ position: "relative" }}>
            <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(18px, 2.5vw, 26px)", color: "#F0E6D3", lineHeight: 1.6, fontWeight: 400, fontStyle: "italic", marginBottom: "36px", maxWidth: "800px" }}>
              "{TESTIMONIALS[0].quote}"
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <img src={TESTIMONIALS[0].img} alt={TESTIMONIALS[0].name} style={{ width: "56px", height: "56px", objectFit: "cover", filter: "brightness(0.85) saturate(0.7)" }} />
              <div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px", fontWeight: 600, color: "#F0E6D3" }}>{TESTIMONIALS[0].name}</div>
                <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.2em", color: "rgba(201,168,76,0.6)", textTransform: "uppercase", marginTop: "4px" }}>{TESTIMONIALS[0].role} · Since {TESTIMONIALS[0].since}</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "20px" }}>
          {TESTIMONIALS.slice(1).map((t, i) => (
            <motion.div key={t.name} {...fadeUp(i * 0.09)}
              style={{ padding: "32px 28px", border: "1px solid rgba(201,168,76,0.12)", background: "rgba(18,15,10,0.7)", position: "relative", transition: "all 0.3s" }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.28)"; e.currentTarget.style.background = "rgba(22,19,13,0.9)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.12)"; e.currentTarget.style.background = "rgba(18,15,10,0.7)"; }}>
              <div style={{ fontSize: "40px", color: "rgba(201,168,76,0.15)", fontFamily: "'Playfair Display', serif", lineHeight: 1, marginBottom: "16px" }}>"</div>
              <p style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300, fontSize: "13.5px", color: "rgba(240,230,211,0.58)", lineHeight: 1.8, marginBottom: "28px", fontStyle: "italic" }}>
                "{t.quote}"
              </p>
              <div style={{ borderTop: "1px solid rgba(201,168,76,0.1)", paddingTop: "20px", display: "flex", alignItems: "center", gap: "14px" }}>
                <img src={t.img} alt={t.name} style={{ width: "44px", height: "44px", objectFit: "cover", filter: "brightness(0.8) saturate(0.7)", flexShrink: 0 }} />
                <div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "14px", fontWeight: 600, color: "#F0E6D3" }}>{t.name}</div>
                  <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.18em", color: "rgba(201,168,76,0.5)", textTransform: "uppercase", marginTop: "3px" }}>{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div {...fadeUp(0.2)} style={{ marginTop: "72px", textAlign: "center", padding: "56px", border: "1px solid rgba(201,168,76,0.1)", background: "rgba(14,11,7,0.8)" }}>
          <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.3em", color: "#C9A84C", textTransform: "uppercase", marginBottom: "16px" }}>Join Them</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 3vw, 36px)", fontWeight: 800, color: "#F0E6D3", lineHeight: 1.2, marginBottom: "16px" }}>Write Your Own Story</h2>
          <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "14px", color: "rgba(240,230,211,0.45)", lineHeight: 1.8, marginBottom: "32px", maxWidth: "440px", margin: "0 auto 32px" }}>2,400+ members have already discovered the extraordinary. Your chapter begins with a single application.</p>
        </motion.div>
      </div>
    </div>
  );
}
