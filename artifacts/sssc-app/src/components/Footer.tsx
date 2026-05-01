interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const link = (page: string, label: string) => (
    <button onClick={() => onNavigate(page)}
      style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'Montserrat', sans-serif", fontSize: "12px", color: "rgba(240,230,211,0.4)", padding: "0", textAlign: "left", transition: "color 0.2s", display: "block", marginBottom: "10px" }}
      onMouseEnter={(e) => (e.currentTarget.style.color = "#C9A84C")}
      onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(240,230,211,0.4)")}>
      {label}
    </button>
  );

  return (
    <footer style={{ borderTop: "1px solid rgba(201,168,76,0.12)", background: "#0a0804", marginTop: "auto" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "64px 40px 40px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: "48px", marginBottom: "48px" }}>
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
              <div style={{ width: "36px", height: "44px", border: "1px solid rgba(201,168,76,0.35)", overflow: "hidden" }}>
                <img src="https://i.pinimg.com/736x/76/eb/f3/76ebf3c792ea5bce0781e36d75b5b918.jpg" alt="SSSC" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              <div>
                <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "13px", letterSpacing: "0.18em", color: "#C9A84C" }}>Sultry Sarah's</div>
                <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "11px", letterSpacing: "0.15em", color: "rgba(201,168,76,0.55)" }}>Social Club</div>
              </div>
            </div>
            <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "12px", color: "rgba(240,230,211,0.38)", lineHeight: 1.8, maxWidth: "260px" }}>
              An exclusive sanctuary where distinguished individuals gather for meaningful connections, curated experiences, and refined pleasures.
            </p>
            <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
              {["Instagram", "Twitter", "LinkedIn"].map((s) => (
                <div key={s} style={{ width: "34px", height: "34px", border: "1px solid rgba(201,168,76,0.2)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", transition: "all 0.2s" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "#C9A84C"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,168,76,0.2)"; }}>
                  <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "8px", color: "rgba(240,230,211,0.4)", letterSpacing: "0.05em" }}>{s[0]}</span>
                </div>
              ))}
            </div>
          </div>
          {/* Company */}
          <div>
            <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.3em", color: "#C9A84C", textTransform: "uppercase", marginBottom: "20px" }}>Company</div>
            {link("home", "Home")}
            {link("about", "About Us")}
            {link("board", "Board of Directors")}
            {link("testimonials", "Testimonials")}
            {link("contact", "Contact")}
          </div>
          {/* Members */}
          <div>
            <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.3em", color: "#C9A84C", textTransform: "uppercase", marginBottom: "20px" }}>Members</div>
            {link("dashboard", "Dashboard")}
            {link("directory", "Directory")}
            {link("events", "Events")}
            {link("messages", "Messages")}
            {link("achievements", "Achievements")}
          </div>
          {/* Legal */}
          <div>
            <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.3em", color: "#C9A84C", textTransform: "uppercase", marginBottom: "20px" }}>Legal</div>
            {link("faqs", "FAQs")}
            {link("terms", "Terms of Service")}
            {link("privacy", "Privacy Policy")}
          </div>
        </div>

        <div style={{ borderTop: "1px solid rgba(201,168,76,0.08)", paddingTop: "24px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
          <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "11px", color: "rgba(240,230,211,0.25)" }}>
            © {new Date().getFullYear()} Sultry Sarah's Social Club. All rights reserved.
          </p>
          <p style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.2em", color: "rgba(201,168,76,0.3)", textTransform: "uppercase" }}>
            By Invitation Only
          </p>
        </div>
      </div>
    </footer>
  );
}
