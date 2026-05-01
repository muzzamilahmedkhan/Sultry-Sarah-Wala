import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Search, Phone, MoreHorizontal } from "lucide-react";

interface Conversation {
  id: number;
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
}

interface Message {
  id: number;
  senderId: number;
  text: string;
  time: string;
}

const CONVERSATIONS: Conversation[] = [
  { id: 1, name: "Alexandra Sterling", avatar: "https://picsum.photos/seed/alexandra/80/80", lastMessage: "Looking forward to seeing you at the Masquerade!", time: "2m", unread: 2, online: true },
  { id: 2, name: "Victoria Windsor", avatar: "https://picsum.photos/seed/victoria/80/80", lastMessage: "The wine selection was simply divine last evening.", time: "18m", unread: 0, online: true },
  { id: 3, name: "Marcus Chen", avatar: "https://picsum.photos/seed/marcus/80/80", lastMessage: "Would love to connect about the networking event.", time: "1h", unread: 1, online: false },
  { id: 4, name: "Sophia Laurent", avatar: "https://picsum.photos/seed/sophia/80/80", lastMessage: "Merci beaucoup for your thoughtful introduction.", time: "3h", unread: 0, online: true },
  { id: 5, name: "Alexander Knight", avatar: "https://picsum.photos/seed/alexander/80/80", lastMessage: "The philosophy discussion was quite stimulating.", time: "1d", unread: 0, online: false },
];

const MESSAGES: Record<number, Message[]> = {
  1: [
    { id: 1, senderId: 1, text: "Good evening, darling. I noticed you'll be attending the Midnight Masquerade next week.", time: "8:14 PM" },
    { id: 2, senderId: 0, text: "Indeed! I've been looking forward to it all month. Will you be in attendance?", time: "8:16 PM" },
    { id: 3, senderId: 1, text: "Of course. I've arranged a rather exquisite mask for the occasion. Perhaps we'll find each other in the crowd?", time: "8:19 PM" },
    { id: 4, senderId: 0, text: "That sounds perfectly mysterious. I look forward to the encounter.", time: "8:21 PM" },
    { id: 5, senderId: 1, text: "Looking forward to seeing you at the Masquerade!", time: "8:23 PM" },
  ],
  2: [
    { id: 1, senderId: 2, text: "Last night's gathering was simply extraordinary, wasn't it?", time: "10:05 PM" },
    { id: 2, senderId: 0, text: "The ambiance was perfection. The host truly outdid themselves.", time: "10:08 PM" },
    { id: 3, senderId: 2, text: "The wine selection was simply divine last evening.", time: "10:10 PM" },
  ],
  3: [
    { id: 1, senderId: 3, text: "Hello, I noticed we share an interest in technology and the arts.", time: "6:30 PM" },
    { id: 2, senderId: 0, text: "Indeed! A rare and wonderful combination. Tell me more about yourself.", time: "6:45 PM" },
    { id: 3, senderId: 3, text: "Would love to connect about the networking event.", time: "7:02 PM" },
  ],
  4: [
    { id: 1, senderId: 0, text: "Bonsoir Sophia. Your introduction at dinner was wonderfully curated.", time: "9:15 PM" },
    { id: 2, senderId: 4, text: "Merci beaucoup for your thoughtful introduction.", time: "9:22 PM" },
  ],
  5: [
    { id: 1, senderId: 5, text: "I've been contemplating our conversation on existentialism this evening.", time: "11:30 PM" },
    { id: 2, senderId: 0, text: "As have I. The question of authentic existence in curated spaces is fascinating.", time: "11:44 PM" },
    { id: 3, senderId: 5, text: "The philosophy discussion was quite stimulating.", time: "11:55 PM" },
  ],
};

export default function Messages() {
  const [activeConv, setActiveConv] = useState<number | null>(1);
  const [search, setSearch] = useState("");
  const [input, setInput] = useState("");
  const [localMessages, setLocalMessages] = useState<Record<number, Message[]>>(MESSAGES);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [activeConv, localMessages]);

  const send = () => {
    if (!input.trim() || activeConv === null) return;
    const msg: Message = { id: Date.now(), senderId: 0, text: input.trim(), time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) };
    setLocalMessages((prev) => ({ ...prev, [activeConv]: [...(prev[activeConv] || []), msg] }));
    setInput("");
  };

  const filtered = CONVERSATIONS.filter((c) => !search || c.name.toLowerCase().includes(search.toLowerCase()));
  const activeContact = CONVERSATIONS.find((c) => c.id === activeConv);
  const msgs = activeConv ? (localMessages[activeConv] || []) : [];

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#0D0A07", color: "#F0E6D3" }}>
      {/* Header */}
      <div style={{ borderBottom: "1px solid rgba(201,168,76,0.1)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "48px 40px 32px" }}>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
              <div style={{ height: "1px", width: "40px", background: "linear-gradient(to right, transparent, #C9A84C)" }} />
              <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.4em", color: "#C9A84C", textTransform: "uppercase" }}>Private Correspondence</span>
            </div>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 3.5vw, 44px)", fontWeight: 900, color: "#F0E6D3", lineHeight: 1.1 }}>Messages</h1>
          </motion.div>
        </div>
      </div>

      {/* Main Panel */}
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "32px 40px 80px", width: "100%" }}>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
          style={{ display: "grid", gridTemplateColumns: "300px 1fr", border: "1px solid rgba(201,168,76,0.15)", height: "600px", overflow: "hidden" }}>

          {/* Sidebar */}
          <div style={{ borderRight: "1px solid rgba(201,168,76,0.12)", display: "flex", flexDirection: "column", background: "rgba(18,15,10,0.8)" }}>
            <div style={{ padding: "14px", borderBottom: "1px solid rgba(201,168,76,0.1)" }}>
              <div style={{ position: "relative" }}>
                <Search size={12} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "rgba(201,168,76,0.4)", pointerEvents: "none" }} />
                <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search conversations..."
                  style={{ width: "100%", padding: "9px 12px 9px 32px", background: "rgba(24,21,15,0.8)", border: "1px solid rgba(201,168,76,0.15)", color: "#F0E6D3", fontFamily: "'Montserrat', sans-serif", fontSize: "12px", outline: "none" }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "#C9A84C")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(201,168,76,0.15)")} />
              </div>
            </div>
            <div style={{ flex: 1, overflowY: "auto" }}>
              {filtered.map((conv) => (
                <div key={conv.id} onClick={() => setActiveConv(conv.id)}
                  style={{ padding: "14px 16px", display: "flex", gap: "12px", alignItems: "flex-start", cursor: "pointer", borderBottom: "1px solid rgba(201,168,76,0.06)", background: activeConv === conv.id ? "rgba(201,168,76,0.07)" : "transparent", transition: "background 0.2s", borderLeft: activeConv === conv.id ? "2px solid #C9A84C" : "2px solid transparent" }}>
                  <div style={{ position: "relative", flexShrink: 0 }}>
                    <img src={conv.avatar} alt={conv.name} style={{ width: "42px", height: "42px", objectFit: "cover", filter: "brightness(0.85)" }} />
                    <div style={{ position: "absolute", bottom: "1px", right: "1px", width: "9px", height: "9px", borderRadius: "50%", background: conv.online ? "#4ade80" : "#4b5563", border: "2px solid #18150f" }} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "4px" }}>
                      <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "13px", fontWeight: 600, color: "#F0E6D3", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: "130px" }}>{conv.name}</span>
                      <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", color: "rgba(240,230,211,0.3)", flexShrink: 0, marginLeft: "6px" }}>{conv.time}</span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "11px", color: "rgba(240,230,211,0.38)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", flex: 1, minWidth: 0 }}>{conv.lastMessage}</p>
                      {conv.unread > 0 && (
                        <span style={{ flexShrink: 0, marginLeft: "6px", minWidth: "18px", height: "18px", borderRadius: "9px", background: "#C9A84C", color: "#0D0A07", fontFamily: "'Montserrat', sans-serif", fontSize: "9px", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>{conv.unread}</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Chat */}
          {activeContact ? (
            <div style={{ display: "flex", flexDirection: "column", background: "rgba(13,10,7,0.6)" }}>
              <div style={{ padding: "14px 20px", borderBottom: "1px solid rgba(201,168,76,0.1)", display: "flex", alignItems: "center", gap: "12px", background: "rgba(18,15,10,0.6)" }}>
                <div style={{ position: "relative" }}>
                  <img src={activeContact.avatar} alt={activeContact.name} style={{ width: "36px", height: "36px", objectFit: "cover", filter: "brightness(0.85)" }} />
                  <div style={{ position: "absolute", bottom: "1px", right: "1px", width: "8px", height: "8px", borderRadius: "50%", background: activeContact.online ? "#4ade80" : "#4b5563", border: "2px solid #18150f" }} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px", fontWeight: 600, color: "#F0E6D3" }}>{activeContact.name}</div>
                  <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", color: activeContact.online ? "#4ade80" : "rgba(240,230,211,0.3)" }}>{activeContact.online ? "Online" : "Offline"}</div>
                </div>
                <div style={{ display: "flex", gap: "8px" }}>
                  {[Phone, MoreHorizontal].map((Icon, i) => (
                    <button key={i} style={{ background: "none", border: "1px solid rgba(201,168,76,0.15)", color: "rgba(201,168,76,0.5)", cursor: "pointer", padding: "7px", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s" }}
                      onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#C9A84C"; e.currentTarget.style.color = "#C9A84C"; }}
                      onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.15)"; e.currentTarget.style.color = "rgba(201,168,76,0.5)"; }}>
                      <Icon size={14} />
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ flex: 1, overflowY: "auto", padding: "24px 20px", display: "flex", flexDirection: "column", gap: "14px" }}>
                <AnimatePresence initial={false}>
                  {msgs.map((msg) => (
                    <motion.div key={msg.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}
                      style={{ display: "flex", justifyContent: msg.senderId === 0 ? "flex-end" : "flex-start", gap: "10px", alignItems: "flex-end" }}>
                      {msg.senderId !== 0 && (
                        <img src={activeContact.avatar} alt="" style={{ width: "26px", height: "26px", objectFit: "cover", filter: "brightness(0.8)", flexShrink: 0 }} />
                      )}
                      <div style={{ maxWidth: "60%" }}>
                        <div style={{ padding: "10px 14px", background: msg.senderId === 0 ? "rgba(201,168,76,0.14)" : "rgba(30,26,18,0.9)", border: `1px solid ${msg.senderId === 0 ? "rgba(201,168,76,0.28)" : "rgba(201,168,76,0.1)"}` }}>
                          <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "13px", color: msg.senderId === 0 ? "#F0E6D3" : "rgba(240,230,211,0.78)", lineHeight: 1.6 }}>{msg.text}</p>
                        </div>
                        <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", color: "rgba(240,230,211,0.25)", marginTop: "4px", textAlign: msg.senderId === 0 ? "right" : "left" }}>{msg.time}</div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
                <div ref={endRef} />
              </div>

              <div style={{ padding: "12px 16px", borderTop: "1px solid rgba(201,168,76,0.1)", display: "flex", gap: "10px", alignItems: "center", background: "rgba(18,15,10,0.5)" }}>
                <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && send()}
                  placeholder="Compose your message..."
                  style={{ flex: 1, padding: "10px 14px", background: "rgba(24,21,15,0.9)", border: "1px solid rgba(201,168,76,0.18)", color: "#F0E6D3", fontFamily: "'Montserrat', sans-serif", fontSize: "13px", outline: "none" }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "#C9A84C")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(201,168,76,0.18)")} />
                <button onClick={send}
                  style={{ padding: "10px 18px", background: "rgba(201,168,76,0.12)", border: "1px solid #C9A84C", color: "#C9A84C", cursor: "pointer", display: "flex", alignItems: "center", gap: "7px", fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.15em", textTransform: "uppercase", transition: "all 0.2s", whiteSpace: "nowrap" }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(201,168,76,0.22)")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(201,168,76,0.12)")}>
                  <Send size={12} /> Send
                </button>
              </div>
            </div>
          ) : (
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", flex: 1 }}>
              <p style={{ fontFamily: "'Cormorant SC', serif", fontSize: "13px", letterSpacing: "0.3em", color: "rgba(240,230,211,0.2)", textTransform: "uppercase" }}>Select a conversation</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
