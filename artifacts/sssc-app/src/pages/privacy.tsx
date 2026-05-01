import { motion } from "framer-motion";

const fadeUp = (delay = 0) => ({ initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.65, delay } });

const SECTIONS = [
  { title: "1. Information We Collect", content: "We collect information you provide directly to us, including your name, email address, phone number, date of birth, location, and payment information when you apply for or maintain membership. We also collect information about your use of our platform, including event attendance, messages (in encrypted form), and profile interactions. We may collect technical information such as device type, browser type, and IP address to improve our services." },
  { title: "2. How We Use Your Information", content: "We use your personal information to process membership applications, manage your account, curate event recommendations, facilitate member connections (with your consent), process payments, send communications about events and club updates, and improve our services. We will never use your information for advertising to third parties or sell it to any external organization." },
  { title: "3. Information Sharing and Disclosure", content: "We do not sell, trade, or share your personal information with third parties except: with service providers who assist in operating our platform (under strict confidentiality agreements); when required by law or legal process; to protect the safety of our members or the public; with your explicit consent. All staff and contractors sign comprehensive confidentiality agreements." },
  { title: "4. Data Security", content: "We employ military-grade encryption (AES-256) for all data at rest and in transit. We conduct regular security audits and penetration testing. Our infrastructure is hosted on ISO 27001-certified servers. We maintain a dedicated security team under our Chief Privacy Officer. In the event of a data breach, we will notify affected members within 72 hours as required by applicable law." },
  { title: "5. Member Discretion Policy", content: "All members are contractually required to maintain absolute discretion regarding fellow members. This includes: not sharing member identity or contact information without consent, not photographing or recording other members without consent, not discussing other members' personal information outside the club environment. Violations of this policy may result in legal action." },
  { title: "6. Cookies and Tracking", content: "We use essential cookies to maintain your session and preferences on our platform. We do not use advertising cookies or third-party tracking tools. You may disable cookies in your browser settings, though this may affect platform functionality. We use anonymized analytics to improve our services and never link analytics data to individual members." },
  { title: "7. Data Retention", content: "We retain your personal information for as long as your membership is active. Upon termination of membership, we delete personally identifiable information within 90 days, except where retention is required by law or legitimate business purposes. Anonymized and aggregated data may be retained indefinitely for analytical purposes." },
  { title: "8. Your Rights", content: "Depending on your jurisdiction, you may have rights including: access to your personal data, correction of inaccurate data, deletion of your data (right to be forgotten), portability of your data, objection to processing, and withdrawal of consent. To exercise any of these rights, contact our Privacy Officer at privacy@sultrysarahssocialclub.com." },
  { title: "9. International Transfers", content: "SSSC is headquartered in the United States. If you are located outside the US, your information will be transferred to and processed in the US. We comply with applicable data transfer regulations and maintain appropriate safeguards for international transfers." },
  { title: "10. Changes to This Policy", content: "We may update this Privacy Policy from time to time. We will notify you of material changes via email and in-app notification at least 30 days before they take effect. We encourage you to review this policy periodically." },
];

export default function Privacy() {
  return (
    <div style={{ backgroundColor: "#0D0A07", color: "#F0E6D3" }}>
      <div style={{ borderBottom: "1px solid rgba(201,168,76,0.1)", background: "rgba(14,11,7,0.8)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "80px 40px 64px" }}>
          <motion.div {...fadeUp(0)}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
              <div style={{ height: "1px", width: "40px", background: "linear-gradient(to right, transparent, #C9A84C)" }} />
              <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.4em", color: "#C9A84C", textTransform: "uppercase" }}>Legal</span>
            </div>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 900, color: "#F0E6D3", lineHeight: 1.05, marginBottom: "16px" }}>Privacy Policy</h1>
            <p style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300, fontSize: "14px", color: "rgba(240,230,211,0.45)", lineHeight: 1.8 }}>Last updated: May 1, 2024 · Your privacy is our highest obligation.</p>
          </motion.div>
        </div>
      </div>

      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "56px 40px 80px" }}>
        <motion.div {...fadeUp(0)} style={{ padding: "24px 28px", background: "rgba(201,168,76,0.05)", border: "1px solid rgba(201,168,76,0.18)", marginBottom: "48px" }}>
          <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "13px", color: "rgba(240,230,211,0.55)", lineHeight: 1.8 }}>
            At SSSC, privacy is not a legal requirement we reluctantly fulfill — it is a core value and a promise we make to every member. This policy explains how we protect your information and your trust.
          </p>
        </motion.div>

        {SECTIONS.map((s, i) => (
          <motion.div key={s.title} {...fadeUp(i * 0.04)} style={{ marginBottom: "40px", paddingBottom: "40px", borderBottom: "1px solid rgba(201,168,76,0.07)" }}>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", fontWeight: 600, color: "#F0E6D3", marginBottom: "16px" }}>{s.title}</h2>
            <p style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300, fontSize: "14px", color: "rgba(240,230,211,0.52)", lineHeight: 1.9 }}>{s.content}</p>
          </motion.div>
        ))}

        <motion.div {...fadeUp(0.1)} style={{ padding: "28px", border: "1px solid rgba(201,168,76,0.15)", background: "rgba(18,15,10,0.6)" }}>
          <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "13px", color: "rgba(240,230,211,0.45)", lineHeight: 1.8, marginBottom: "10px" }}>Privacy questions or rights requests:</p>
          <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "13px", color: "#C9A84C" }}>privacy@sultrysarahssocialclub.com</p>
        </motion.div>
      </div>
    </div>
  );
}
