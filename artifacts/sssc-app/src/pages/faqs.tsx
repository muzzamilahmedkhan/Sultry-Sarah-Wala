import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const fadeUp = (delay = 0) => ({ initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.65, delay } });

const FAQS = [
  { cat: "Membership", q: "How do I become a member of SSSC?", a: "Membership is by invitation and application only. You can submit an application through our website or be introduced by an existing member. All applications are reviewed by our Membership Director, and the process typically takes 2-4 weeks." },
  { cat: "Membership", q: "What is the vetting process like?", a: "Our vetting process is thorough but respectful. It includes a review of your application, professional references, and an in-person or video interview with our Membership team. We look for individuals who align with our values of authenticity, discretion, and genuine connection." },
  { cat: "Membership", q: "Can I upgrade or downgrade my membership tier?", a: "Yes. You can upgrade your membership at any time from your Settings page. Downgrades take effect at the next billing cycle. Our team is also available to discuss which tier best suits your lifestyle and goals." },
  { cat: "Events", q: "How do I register for events?", a: "All events are listed in the Browse Events section of your member dashboard. Simply click 'Reserve Spot' on any event. Some events require additional screening or are limited to specific membership tiers." },
  { cat: "Events", q: "What is the cancellation policy for events?", a: "Cancellations made more than 72 hours before an event receive a full refund. Cancellations within 72 hours are eligible for a credit toward a future event. No-shows are not eligible for refunds." },
  { cat: "Events", q: "Are events photographed or recorded?", a: "Photography and recording at SSSC events is strictly prohibited without explicit consent. Our private events are protected by our comprehensive privacy policy, and all staff sign strict confidentiality agreements." },
  { cat: "Privacy & Safety", q: "How is my personal information protected?", a: "We employ military-grade encryption for all personal data, maintain strict data minimization practices, and never share member information with third parties. Our Chief Privacy Officer oversees all data security protocols." },
  { cat: "Privacy & Safety", q: "What is the code of conduct at events?", a: "All members are required to treat fellow members with the utmost respect, dignity, and courtesy. Consent is paramount at all SSSC events. Any violation of our code of conduct results in immediate suspension or termination of membership." },
  { cat: "Billing", q: "What payment methods do you accept?", a: "We accept all major credit and debit cards, as well as bank transfers for annual memberships. All transactions are processed securely through our encrypted payment system." },
  { cat: "Billing", q: "Is there a refund policy for membership fees?", a: "Annual memberships are refundable within 30 days of purchase. Monthly memberships are non-refundable once the billing period has begun. If you are dissatisfied for any reason, please contact our team." },
];

const CATS = ["All", ...Array.from(new Set(FAQS.map(f => f.cat)))];

export default function FAQs() {
  const [open, setOpen] = useState<number | null>(null);
  const [cat, setCat] = useState("All");
  const filtered = cat === "All" ? FAQS : FAQS.filter(f => f.cat === cat);

  return (
    <div style={{ backgroundColor: "#0D0A07", color: "#F0E6D3" }}>
      <div style={{ borderBottom: "1px solid rgba(201,168,76,0.1)", background: "rgba(14,11,7,0.8)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "80px 40px 64px" }}>
          <motion.div {...fadeUp(0)}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
              <div style={{ height: "1px", width: "40px", background: "linear-gradient(to right, transparent, #C9A84C)" }} />
              <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.4em", color: "#C9A84C", textTransform: "uppercase" }}>Questions</span>
            </div>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 900, color: "#F0E6D3", lineHeight: 1.05, marginBottom: "16px" }}>Frequently Asked Questions</h1>
            <p style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300, fontSize: "16px", color: "rgba(240,230,211,0.5)", maxWidth: "480px", lineHeight: 1.8 }}>Everything you need to know about membership, events, and the SSSC experience.</p>
          </motion.div>
        </div>
      </div>

      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "56px 40px 80px" }}>
        {/* Category filter */}
        <motion.div {...fadeUp(0)} style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "48px" }}>
          {CATS.map((c) => (
            <button key={c} onClick={() => setCat(c)}
              style={{ padding: "9px 18px", border: `1px solid ${cat === c ? "#C9A84C" : "rgba(201,168,76,0.18)"}`, background: cat === c ? "rgba(201,168,76,0.1)" : "transparent", color: cat === c ? "#C9A84C" : "rgba(240,230,211,0.4)", fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", cursor: "pointer", transition: "all 0.22s" }}>
              {c}
            </button>
          ))}
        </motion.div>

        {/* Accordion */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
          {filtered.map((faq, i) => {
            const isOpen = open === i;
            return (
              <motion.div key={i} {...fadeUp(i * 0.05)}
                style={{ borderBottom: "1px solid rgba(201,168,76,0.1)", background: isOpen ? "rgba(18,15,10,0.6)" : "transparent", transition: "background 0.25s" }}>
                <button onClick={() => setOpen(isOpen ? null : i)}
                  style={{ width: "100%", padding: "24px 0", display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "20px", background: "none", border: "none", cursor: "pointer", textAlign: "left" }}>
                  <div>
                    <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "8px", letterSpacing: "0.22em", color: "rgba(201,168,76,0.45)", textTransform: "uppercase", display: "block", marginBottom: "8px" }}>{faq.cat}</span>
                    <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "17px", fontWeight: 600, color: isOpen ? "#C9A84C" : "#F0E6D3", lineHeight: 1.35, transition: "color 0.25s" }}>{faq.q}</span>
                  </div>
                  <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.25 }} style={{ flexShrink: 0, marginTop: "4px" }}>
                    <ChevronDown size={16} style={{ color: isOpen ? "#C9A84C" : "rgba(240,230,211,0.3)" }} />
                  </motion.div>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: "easeInOut" }} style={{ overflow: "hidden" }}>
                      <p style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300, fontSize: "14px", color: "rgba(240,230,211,0.55)", lineHeight: 1.8, paddingBottom: "24px" }}>{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
