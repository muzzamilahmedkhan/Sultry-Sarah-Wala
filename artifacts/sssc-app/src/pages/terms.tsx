import { motion } from "framer-motion";

const fadeUp = (delay = 0) => ({ initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.65, delay } });

const SECTIONS = [
  { title: "1. Acceptance of Terms", content: "By applying for, accepting, or maintaining membership in Sultry Sarah's Social Club (\"SSSC\" or the \"Club\"), you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, you may not become or remain a member of SSSC. These terms constitute a legally binding agreement between you and SSSC, Inc." },
  { title: "2. Membership Eligibility", content: "Membership is open to individuals 21 years of age or older who meet our membership criteria. All applicants are subject to a vetting process at the sole discretion of SSSC's Membership Committee. Membership may be declined or terminated without cause. SSSC maintains the right to limit membership numbers to preserve the quality of experience for all members." },
  { title: "3. Code of Conduct", content: "All members are required to treat fellow members, guests, and staff with dignity, respect, and courtesy at all times. Consent is foundational to all interactions within SSSC events and spaces. Harassment, discrimination, or any form of non-consensual behavior will result in immediate suspension and permanent expulsion from the Club. All complaints will be investigated promptly and confidentially." },
  { title: "4. Privacy and Discretion", content: "Members agree to maintain absolute discretion regarding fellow members, events, and any information shared within the Club. Unauthorized photography, recording, or sharing of information about other members or events is strictly prohibited and may result in legal action. This obligation of discretion survives termination of membership." },
  { title: "5. Membership Fees and Billing", content: "Membership fees are billed according to the selected tier and billing cycle. Annual fees are due in full upon renewal. Monthly fees are billed on the anniversary of the member's subscription date. All fees are non-refundable except as specified in our Refund Policy. SSSC reserves the right to modify membership fees with 30 days written notice." },
  { title: "6. Event Participation", content: "Participation in SSSC events is subject to availability and may be limited by membership tier. Event fees are separate from membership fees and are detailed on each event listing. SSSC reserves the right to refuse admission to any event at its sole discretion. Members are responsible for their own conduct and the conduct of any guests they bring to events." },
  { title: "7. Intellectual Property", content: "All content on the SSSC platform, including but not limited to text, images, graphics, and software, is the property of SSSC, Inc. and is protected by applicable intellectual property laws. Members may not reproduce, distribute, or create derivative works from SSSC content without express written permission." },
  { title: "8. Limitation of Liability", content: "SSSC shall not be liable for any indirect, incidental, special, or consequential damages arising from membership or participation in events. Our total liability to any member shall not exceed the membership fees paid in the 12 months preceding the claim. Nothing in these terms limits liability for death or personal injury caused by negligence." },
  { title: "9. Governing Law", content: "These Terms of Service shall be governed by the laws of the State of California, without regard to conflict of law provisions. Any disputes shall be resolved through binding arbitration in Los Angeles County, California, under the rules of the American Arbitration Association." },
  { title: "10. Changes to Terms", content: "SSSC reserves the right to modify these Terms of Service at any time. Members will be notified of material changes via email and in-app notification at least 30 days before changes take effect. Continued membership after the effective date constitutes acceptance of the new terms." },
];

export default function Terms() {
  return (
    <div style={{ backgroundColor: "#0D0A07", color: "#F0E6D3" }}>
      <div style={{ borderBottom: "1px solid rgba(201,168,76,0.1)", background: "rgba(14,11,7,0.8)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "80px 40px 64px" }}>
          <motion.div {...fadeUp(0)}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
              <div style={{ height: "1px", width: "40px", background: "linear-gradient(to right, transparent, #C9A84C)" }} />
              <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.4em", color: "#C9A84C", textTransform: "uppercase" }}>Legal</span>
            </div>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 900, color: "#F0E6D3", lineHeight: 1.05, marginBottom: "16px" }}>Terms of Service</h1>
            <p style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300, fontSize: "14px", color: "rgba(240,230,211,0.45)", lineHeight: 1.8 }}>Last updated: May 1, 2024 · Effective: May 1, 2024</p>
          </motion.div>
        </div>
      </div>

      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "56px 40px 80px" }}>
        <motion.div {...fadeUp(0)} style={{ padding: "24px 28px", background: "rgba(201,168,76,0.05)", border: "1px solid rgba(201,168,76,0.18)", marginBottom: "48px" }}>
          <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "13px", color: "rgba(240,230,211,0.55)", lineHeight: 1.8 }}>
            Please read these Terms of Service carefully before becoming a member of Sultry Sarah's Social Club. By joining, you acknowledge that you have read, understood, and agree to be bound by these terms.
          </p>
        </motion.div>

        {SECTIONS.map((s, i) => (
          <motion.div key={s.title} {...fadeUp(i * 0.04)} style={{ marginBottom: "40px", paddingBottom: "40px", borderBottom: "1px solid rgba(201,168,76,0.07)" }}>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", fontWeight: 600, color: "#F0E6D3", marginBottom: "16px" }}>{s.title}</h2>
            <p style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300, fontSize: "14px", color: "rgba(240,230,211,0.52)", lineHeight: 1.9 }}>{s.content}</p>
          </motion.div>
        ))}

        <motion.div {...fadeUp(0.1)} style={{ padding: "28px", border: "1px solid rgba(201,168,76,0.15)", background: "rgba(18,15,10,0.6)" }}>
          <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "13px", color: "rgba(240,230,211,0.45)", lineHeight: 1.8, marginBottom: "10px" }}>For questions about these Terms of Service, please contact our legal team:</p>
          <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "13px", color: "#C9A84C" }}>legal@sultrysarahssocialclub.com</p>
        </motion.div>
      </div>
    </div>
  );
}
