import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Search, Video, MoreHorizontal } from "lucide-react";

interface Message {
  id: number;
  content: string;
  timestamp: string;
  isOwn: boolean;
}

interface Conversation {
  id: number;
  name: string;
  avatar: string;
  status: "online" | "offline" | "away";
  lastMessage: string;
  lastTime: string;
  unread: number;
  isTyping?: boolean;
}

const CONVERSATIONS: Conversation[] = [
  { id: 1, name: "Alexandra Sterling", avatar: "https://picsum.photos/seed/alexandra/200/200", status: "online", lastMessage: "Looking forward to seeing you at the event!", lastTime: "2m ago", unread: 2 },
  { id: 2, name: "Marcus Chen", avatar: "https://picsum.photos/seed/marcus/200/200", status: "offline", lastMessage: "Thanks for the wonderful evening", lastTime: "1h ago", unread: 0 },
  { id: 3, name: "Sophia Laurent", avatar: "https://picsum.photos/seed/sophia/200/200", status: "online", lastMessage: "Would love to connect sometime", lastTime: "3h ago", unread: 1, isTyping: true },
  { id: 4, name: "James Mitchell", avatar: "https://picsum.photos/seed/james/200/200", status: "away", lastMessage: "Let me know when you are available", lastTime: "1d ago", unread: 0 },
  { id: 5, name: "Isabella Rose", avatar: "https://picsum.photos/seed/isabella/200/200", status: "online", lastMessage: "The art gallery was amazing!", lastTime: "2d ago", unread: 0 },
];

const INITIAL_MESSAGES: Record<number, Message[]> = {
  1: [
    { id: 1, content: "Hi! I saw your profile and would love to connect.", timestamp: "10:30 AM", isOwn: false },
    { id: 2, content: "Hello Alexandra! Nice to meet you.", timestamp: "10:32 AM", isOwn: true },
    { id: 3, content: "I am really looking forward to the upcoming event. Are you attending?", timestamp: "10:35 AM", isOwn: false },
    { id: 4, content: "Yes, I will be there! Looking forward to it as well.", timestamp: "10:36 AM", isOwn: true },
    { id: 5, content: "Looking forward to seeing you at the event!", timestamp: "10:38 AM", isOwn: false },
  ],
  2: [{ id: 1, content: "Thanks for the wonderful evening", timestamp: "Yesterday", isOwn: false }],
  3: [{ id: 1, content: "Would love to connect sometime", timestamp: "3h ago", isOwn: false }],
  4: [{ id: 1, content: "Let me know when you are available", timestamp: "Yesterday", isOwn: false }],
  5: [{ id: 1, content: "The art gallery was amazing!", timestamp: "2d ago", isOwn: false }],
};

const statusColors = { online: "#4ade80", away: "#f59e0b", offline: "#4b5563" };

export default function Messages() {
  const [conversations, setConversations] = useState(CONVERSATIONS);
  const [selected, setSelected] = useState<Conversation>(CONVERSATIONS[0]);
  const [messages, setMessages] = useState<Record<number, Message[]>>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, selected]);

  const filteredConvos = conversations.filter((c) => {
    if (!c.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (filter === "unread") return c.unread > 0;
    if (filter === "online") return c.status === "online";
    return true;
  });

  const handleSelect = (conv: Conversation) => {
    setSelected(conv);
    setConversations((prev) => prev.map((c) => c.id === conv.id ? { ...c, unread: 0 } : c));
  };

  const handleSend = () => {
    if (!input.trim()) return;
    const newMsg: Message = { id: Date.now(), content: input, timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), isOwn: true };
    setMessages((prev) => ({ ...prev, [selected.id]: [...(prev[selected.id] || []), newMsg] }));
    setConversations((prev) => prev.map((c) => c.id === selected.id ? { ...c, lastMessage: input, lastTime: "just now" } : c));
    setInput("");
  };

  const currentMessages = messages[selected.id] || [];

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#0D0A07", color: "#F0E6D3" }}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="mb-8">
          <div className="flex items-center gap-4 mb-3">
            <div className="h-px w-12" style={{ background: "linear-gradient(to right, transparent, #C9A84C)" }} />
            <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "11px", letterSpacing: "0.35em", color: "#C9A84C", textTransform: "uppercase" }}>Correspondence</span>
          </div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 900, color: "#F0E6D3" }}>Messages</h1>
        </motion.div>

        {/* Messages Container */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }} style={{ border: "1px solid rgba(201,168,76,0.2)", height: "680px", display: "flex", overflow: "hidden" }}>
          {/* Sidebar */}
          <div style={{ width: "300px", borderRight: "1px solid rgba(201,168,76,0.15)", display: "flex", flexDirection: "column", flexShrink: 0 }}>
            {/* Search */}
            <div style={{ padding: "16px", borderBottom: "1px solid rgba(201,168,76,0.1)" }}>
              <div className="relative mb-3">
                <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#C9A84C" }} />
                <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search..." style={{ width: "100%", padding: "9px 12px 9px 30px", background: "rgba(26,20,6,0.9)", border: "1px solid rgba(201,168,76,0.15)", color: "#F0E6D3", fontFamily: "'Montserrat', sans-serif", fontSize: "12px", outline: "none" }} />
              </div>
              <div className="flex gap-1">
                {[{ id: "all", label: "All" }, { id: "unread", label: "Unread" }, { id: "online", label: "Online" }].map((f) => (
                  <button key={f.id} onClick={() => setFilter(f.id)} style={{ flex: 1, padding: "5px 8px", fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.15em", textTransform: "uppercase", cursor: "pointer", border: `1px solid ${filter === f.id ? "#C9A84C" : "rgba(201,168,76,0.15)"}`, background: filter === f.id ? "rgba(201,168,76,0.1)" : "transparent", color: filter === f.id ? "#C9A84C" : "rgba(240,230,211,0.4)", transition: "all 0.2s" }}>{f.label}</button>
                ))}
              </div>
            </div>
            {/* Conversation list */}
            <div style={{ flex: 1, overflowY: "auto" }}>
              {filteredConvos.map((conv) => (
                <div key={conv.id} onClick={() => handleSelect(conv)} style={{ padding: "14px 16px", borderBottom: "1px solid rgba(201,168,76,0.06)", cursor: "pointer", background: selected.id === conv.id ? "rgba(201,168,76,0.07)" : "transparent", borderLeft: selected.id === conv.id ? "2px solid #C9A84C" : "2px solid transparent", transition: "all 0.2s", display: "flex", gap: "10px", alignItems: "flex-start" }}>
                  <div className="relative flex-shrink-0">
                    <img src={conv.avatar} alt={conv.name} style={{ width: "40px", height: "40px", objectFit: "cover", filter: "brightness(0.85)" }} />
                    <div style={{ position: "absolute", bottom: -1, right: -1, width: "10px", height: "10px", borderRadius: "50%", background: statusColors[conv.status], border: "2px solid #0D0A07" }} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "3px" }}>
                      <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "13px", fontWeight: 600, color: selected.id === conv.id ? "#F0E6D3" : "rgba(240,230,211,0.85)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{conv.name}</span>
                      <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", color: "rgba(240,230,211,0.3)", flexShrink: 0, marginLeft: "6px" }}>{conv.lastTime}</span>
                    </div>
                    {conv.isTyping ? (
                      <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "11px", color: "#C9A84C", fontStyle: "italic" }}>typing...</span>
                    ) : (
                      <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "11px", color: "rgba(240,230,211,0.4)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{conv.lastMessage}</p>
                    )}
                  </div>
                  {conv.unread > 0 && (
                    <div style={{ width: "18px", height: "18px", borderRadius: "50%", background: "#C9A84C", color: "#0D0A07", fontSize: "9px", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{conv.unread}</div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Chat Area */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
            {/* Chat Header */}
            <div style={{ padding: "16px 20px", borderBottom: "1px solid rgba(201,168,76,0.12)", display: "flex", alignItems: "center", gap: "12px", background: "rgba(20,16,14,0.5)" }}>
              <div className="relative">
                <img src={selected.avatar} alt={selected.name} style={{ width: "40px", height: "40px", objectFit: "cover", filter: "brightness(0.85)" }} />
                <div style={{ position: "absolute", bottom: -1, right: -1, width: "10px", height: "10px", borderRadius: "50%", background: statusColors[selected.status], border: "2px solid #141010" }} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px", fontWeight: 600, color: "#F0E6D3" }}>{selected.name}</div>
                <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "11px", color: selected.status === "online" ? "#4ade80" : "rgba(240,230,211,0.4)", marginTop: "1px" }}>{selected.status}</div>
              </div>
              <div style={{ display: "flex", gap: "8px" }}>
                {[Video, MoreHorizontal].map((Icon, i) => (
                  <button key={i} style={{ width: "36px", height: "36px", display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid rgba(201,168,76,0.2)", background: "transparent", color: "rgba(201,168,76,0.6)", cursor: "pointer", transition: "all 0.2s" }} onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#C9A84C"; e.currentTarget.style.color = "#C9A84C"; }} onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.2)"; e.currentTarget.style.color = "rgba(201,168,76,0.6)"; }}>
                    <Icon size={14} />
                  </button>
                ))}
              </div>
            </div>

            {/* Messages */}
            <div style={{ flex: 1, overflowY: "auto", padding: "20px", display: "flex", flexDirection: "column", gap: "12px" }}>
              {currentMessages.map((msg, i) => (
                <motion.div key={msg.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: i * 0.03 }} style={{ display: "flex", justifyContent: msg.isOwn ? "flex-end" : "flex-start", alignItems: "flex-end", gap: "8px" }}>
                  {!msg.isOwn && <img src={selected.avatar} alt="" style={{ width: "28px", height: "28px", objectFit: "cover", filter: "brightness(0.8)", flexShrink: 0 }} />}
                  <div style={{ maxWidth: "65%" }}>
                    <div style={{ padding: "10px 14px", background: msg.isOwn ? "rgba(201,168,76,0.15)" : "rgba(30,24,20,0.9)", border: `1px solid ${msg.isOwn ? "rgba(201,168,76,0.3)" : "rgba(201,168,76,0.1)"}`, fontFamily: "'Montserrat', sans-serif", fontSize: "13px", color: msg.isOwn ? "#F0E6D3" : "rgba(240,230,211,0.85)", lineHeight: 1.6 }}>
                      {msg.content}
                    </div>
                    <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", color: "rgba(240,230,211,0.25)", marginTop: "4px", textAlign: msg.isOwn ? "right" : "left" }}>{msg.timestamp}</div>
                  </div>
                </motion.div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div style={{ padding: "14px 20px", borderTop: "1px solid rgba(201,168,76,0.12)", background: "rgba(20,16,14,0.5)" }}>
              <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && handleSend()} placeholder="Compose a message..." style={{ flex: 1, padding: "11px 16px", background: "rgba(26,20,6,0.9)", border: "1px solid rgba(201,168,76,0.2)", color: "#F0E6D3", fontFamily: "'Montserrat', sans-serif", fontSize: "13px", outline: "none", transition: "border-color 0.3s" }} onFocus={(e) => (e.currentTarget.style.borderColor = "#C9A84C")} onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(201,168,76,0.2)")} />
                <button onClick={handleSend} disabled={!input.trim()} style={{ width: "44px", height: "44px", display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid #C9A84C", background: input.trim() ? "rgba(201,168,76,0.12)" : "transparent", color: input.trim() ? "#C9A84C" : "rgba(201,168,76,0.3)", cursor: input.trim() ? "pointer" : "not-allowed", transition: "all 0.3s", flexShrink: 0 }}>
                  <Send size={15} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
