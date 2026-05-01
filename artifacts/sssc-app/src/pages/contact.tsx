import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Check } from "lucide-react";

const fadeUp = (delay = 0) => ({ initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.7, delay } });

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const inputStyle = {
    width: "100%", padding: "12px 16px", background: "rgba(24,21,15,0.8)",
    border: "1px solid rgba(201,168,76,0.2)", color: "#F0E6D3",
    fontFamily: "'Montserrat', sans-serif", fontSize: "13px", outline: "none", transition: "border-color 0.25s",
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  return (
    <div style={{ backgroundColor: "#0D0A07", color: "#F0E6D3" }}>
      {/* Header */}
      <div style={{ borderBottom: "1px solid rgba(201,168,76,0.1)", background: "rgba(14,11,7,0.8)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "80px 40px 64px" }}>
          <motion.div {...fadeUp(0)}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
              <div style={{ height: "1px", width: "40px", background: "linear-gradient(to right, transparent, #C9A84C)" }} />
              <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.4em", color: "#C9A84C", textTransform: "uppercase" }}>Reach Out</span>
            </div>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 900, color: "#F0E6D3", lineHeight: 1.05, marginBottom: "16px" }}>Contact Us</h1>
            <p style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300, fontSize: "16px", color: "rgba(240,230,211,0.5)", maxWidth: "480px", lineHeight: 1.8 }}>We would be delighted to hear from you. Our team responds to all inquiries within 24 hours.</p>
          </motion.div>
        </div>
      </div>

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "64px 40px 80px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: "64px", alignItems: "start" }}>
          {/* Info panel */}
          <motion.div {...fadeUp(0)}>
            <div style={{ marginBottom: "48px" }}>
              <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.3em", color: "#C9A84C", textTransform: "uppercase", marginBottom: "28px" }}>Get In Touch</div>
              {[
                { icon: MapPin, label: "Address", value: "1248 Sunset Boulevard\nBel-Air, Los Angeles, CA 90077" },
                { icon: Phone, label: "Phone", value: "+1 (310) 555-0192" },
                { icon: Mail, label: "Email", value: "hello@sultrysarahssocialclub.com" },
                { icon: Clock, label: "Office Hours", value: "Monday – Friday\n10:00 AM – 7:00 PM PST" },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} style={{ display: "flex", gap: "18px", alignItems: "flex-start", marginBottom: "28px" }}>
                  <div style={{ width: "42px", height: "42px", border: "1px solid rgba(201,168,76,0.22)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: "2px" }}>
                    <Icon size={14} style={{ color: "#C9A84C" }} />
                  </div>
                  <div>
                    <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.22em", color: "rgba(201,168,76,0.5)", textTransform: "uppercase", marginBottom: "6px" }}>{label}</div>
                    <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "13px", color: "rgba(240,230,211,0.62)", lineHeight: 1.7, whiteSpace: "pre-line" }}>{value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Map placeholder */}
            <div style={{ border: "1px solid rgba(201,168,76,0.18)", height: "220px", background: "rgba(18,15,10,0.8)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", inset: 0, opacity: 0.04, backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 30px, rgba(201,168,76,1) 30px, rgba(201,168,76,1) 31px), repeating-linear-gradient(90deg, transparent, transparent 30px, rgba(201,168,76,1) 30px, rgba(201,168,76,1) 31px)" }} />
              <div style={{ textAlign: "center" }}>
                <MapPin size={24} style={{ color: "#C9A84C", marginBottom: "10px" }} />
                <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.22em", color: "rgba(240,230,211,0.3)", textTransform: "uppercase" }}>Bel-Air, Los Angeles</div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div {...fadeUp(0.1)}>
            <div style={{ background: "rgba(18,15,10,0.6)", border: "1px solid rgba(201,168,76,0.15)", padding: "40px" }}>
              <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.3em", color: "#C9A84C", textTransform: "uppercase", marginBottom: "28px" }}>Send a Message</div>
              {sent ? (
                <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} style={{ textAlign: "center", padding: "48px 24px" }}>
                  <div style={{ width: "56px", height: "56px", border: "1px solid rgba(74,222,128,0.4)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
                    <Check size={22} style={{ color: "#4ade80" }} />
                  </div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", color: "#F0E6D3", marginBottom: "12px" }}>Message Received</div>
                  <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "13px", color: "rgba(240,230,211,0.5)", lineHeight: 1.7 }}>Thank you for reaching out. A member of our team will respond within 24 hours.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "14px" }}>
                    {[{ label: "Full Name", key: "name" as const, type: "text", placeholder: "Your name" }, { label: "Email Address", key: "email" as const, type: "email", placeholder: "your@email.com" }].map(({ label, key, type, placeholder }) => (
                      <div key={key}>
                        <label style={{ fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.22em", color: "rgba(240,230,211,0.4)", textTransform: "uppercase", display: "block", marginBottom: "7px" }}>{label}</label>
                        <input type={type} value={form[key]} onChange={(e) => setForm(p => ({ ...p, [key]: e.target.value }))} placeholder={placeholder} required style={inputStyle}
                          onFocus={(e) => (e.currentTarget.style.borderColor = "#C9A84C")}
                          onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(201,168,76,0.2)")} />
                      </div>
                    ))}
                  </div>
                  {[
                    { label: "Phone Number", key: "phone" as const, type: "tel", placeholder: "+1 (555) 000-0000" },
                    { label: "Subject", key: "subject" as const, type: "text", placeholder: "How can we help?" },
                  ].map(({ label, key, type, placeholder }) => (
                    <div key={key} style={{ marginBottom: "14px" }}>
                      <label style={{ fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.22em", color: "rgba(240,230,211,0.4)", textTransform: "uppercase", display: "block", marginBottom: "7px" }}>{label}</label>
                      <input type={type} value={form[key]} onChange={(e) => setForm(p => ({ ...p, [key]: e.target.value }))} placeholder={placeholder} style={inputStyle}
                        onFocus={(e) => (e.currentTarget.style.borderColor = "#C9A84C")}
                        onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(201,168,76,0.2)")} />
                    </div>
                  ))}
                  <div style={{ marginBottom: "24px" }}>
                    <label style={{ fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.22em", color: "rgba(240,230,211,0.4)", textTransform: "uppercase", display: "block", marginBottom: "7px" }}>Message</label>
                    <textarea value={form.message} onChange={(e) => setForm(p => ({ ...p, message: e.target.value }))} placeholder="Tell us what's on your mind..." rows={5} required
                      style={{ ...inputStyle, resize: "vertical", lineHeight: 1.7 }}
                      onFocus={(e) => (e.currentTarget.style.borderColor = "#C9A84C")}
                      onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(201,168,76,0.2)")} />
                  </div>
                  <button type="submit"
                    style={{ width: "100%", padding: "14px", background: "rgba(201,168,76,0.1)", border: "1px solid #C9A84C", color: "#C9A84C", fontFamily: "'Cormorant SC', serif", fontSize: "11px", letterSpacing: "0.28em", textTransform: "uppercase", cursor: "pointer", transition: "all 0.25s" }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(201,168,76,0.2)")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(201,168,76,0.1)")}>
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
