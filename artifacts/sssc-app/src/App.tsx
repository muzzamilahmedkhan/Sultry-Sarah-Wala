import { useState } from "react";
import { motion } from "framer-motion";
import MembersDirectory from "@/pages/members-directory";
import BrowseEvents from "@/pages/browse-events";
import Messages from "@/pages/messages";
import Achievements from "@/pages/achievements";
import Settings from "@/pages/settings";

const PAGES = [
  { id: "directory", label: "Members Directory" },
  { id: "events", label: "Browse Events" },
  { id: "messages", label: "Messages" },
  { id: "achievements", label: "Achievements" },
  { id: "settings", label: "Settings" },
];

function App() {
  const [active, setActive] = useState("directory");

  const renderPage = () => {
    switch (active) {
      case "directory": return <MembersDirectory />;
      case "events": return <BrowseEvents />;
      case "messages": return <Messages />;
      case "achievements": return <Achievements />;
      case "settings": return <Settings />;
      default: return <MembersDirectory />;
    }
  };

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#0D0A07" }}>
      {/* Top Navigation */}
      <nav style={{ position: "sticky", top: 0, zIndex: 100, borderBottom: "1px solid rgba(201,168,76,0.15)", background: "rgba(13,10,7,0.95)", backdropFilter: "blur(12px)", padding: "0 24px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", display: "flex", alignItems: "center", gap: "8px", overflowX: "auto" }}>
          {/* Logo mark */}
          <div style={{ marginRight: "16px", flexShrink: 0, display: "flex", alignItems: "center", gap: "10px", paddingRight: "20px", borderRight: "1px solid rgba(201,168,76,0.15)" }}>
            <div style={{ width: "32px", height: "40px", border: "1px solid rgba(201,168,76,0.5)", overflow: "hidden", flexShrink: 0 }}>
              <img src="https://i.pinimg.com/736x/76/eb/f3/76ebf3c792ea5bce0781e36d75b5b918.jpg" alt="SSSC" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.2em", color: "rgba(201,168,76,0.7)", textTransform: "uppercase", whiteSpace: "nowrap" }}>SSSC</span>
          </div>

          {PAGES.map((page) => (
            <button
              key={page.id}
              onClick={() => setActive(page.id)}
              style={{ position: "relative", padding: "18px 14px", background: "none", border: "none", cursor: "pointer", fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: active === page.id ? "#C9A84C" : "rgba(240,230,211,0.4)", transition: "color 0.3s", whiteSpace: "nowrap" }}
            >
              {page.label}
              {active === page.id && (
                <motion.div layoutId="nav-underline" style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "1px", background: "#C9A84C" }} transition={{ type: "spring", stiffness: 400, damping: 35 }} />
              )}
            </button>
          ))}
        </div>
      </nav>

      {/* Page Content */}
      <motion.div key={active} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
        {renderPage()}
      </motion.div>
    </div>
  );
}

export default App;
