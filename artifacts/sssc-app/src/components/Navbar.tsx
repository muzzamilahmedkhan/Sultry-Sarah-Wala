import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

const PUBLIC_NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  {
    id: "community", label: "Community", children: [
      { id: "board", label: "Board of Directors" },
      { id: "testimonials", label: "Testimonials" },
      { id: "faqs", label: "FAQs" },
    ]
  },
  { id: "contact", label: "Contact" },
];

const MEMBER_NAV = [
  { id: "dashboard", label: "Dashboard" },
  { id: "directory", label: "Members" },
  { id: "events", label: "Events" },
  { id: "messages", label: "Messages" },
  { id: "achievements", label: "Achievements" },
  { id: "settings", label: "Settings" },
];

const MEMBER_PAGES = ["dashboard", "directory", "events", "messages", "achievements", "settings"];

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdown, setDropdown] = useState<string | null>(null);
  const isMemberPage = MEMBER_PAGES.includes(currentPage);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const navigate = (page: string) => {
    onNavigate(page);
    setMobileOpen(false);
    setDropdown(null);
  };

  const navItems = isMemberPage ? MEMBER_NAV : PUBLIC_NAV;

  return (
    <>
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 500,
        borderBottom: `1px solid ${scrolled || mobileOpen ? "rgba(201,168,76,0.18)" : "rgba(201,168,76,0.08)"}`,
        background: scrolled || mobileOpen ? "rgba(13,10,7,0.97)" : "rgba(13,10,7,0.6)",
        backdropFilter: "blur(16px)", transition: "all 0.4s",
      }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 40px", display: "flex", alignItems: "center", height: "68px", gap: "0" }}>
          {/* Logo */}
          <button onClick={() => navigate("home")}
            style={{ display: "flex", alignItems: "center", gap: "12px", background: "none", border: "none", cursor: "pointer", marginRight: "auto", padding: "0" }}>
            <div style={{ width: "36px", height: "44px", border: "1px solid rgba(201,168,76,0.4)", overflow: "hidden", flexShrink: 0 }}>
              <img src="https://i.pinimg.com/736x/76/eb/f3/76ebf3c792ea5bce0781e36d75b5b918.jpg" alt="SSSC" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            <div style={{ textAlign: "left" }}>
              <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "13px", letterSpacing: "0.18em", color: "#C9A84C", lineHeight: 1 }}>SSSC</div>
              <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "8px", letterSpacing: "0.22em", color: "rgba(240,230,211,0.35)", textTransform: "uppercase", marginTop: "3px" }}>Social Club</div>
            </div>
          </button>

          {/* Desktop nav */}
          <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            {navItems.map((item) => {
              const hasChildren = "children" in item && item.children;
              const isActive = currentPage === item.id || (hasChildren && item.children?.some(c => c.id === currentPage));
              return (
                <div key={item.id} style={{ position: "relative" }}
                  onMouseEnter={() => hasChildren && setDropdown(item.id)}
                  onMouseLeave={() => setDropdown(null)}>
                  <button onClick={() => !hasChildren && navigate(item.id)}
                    style={{ display: "flex", alignItems: "center", gap: "4px", padding: "8px 14px", background: "none", border: "none", cursor: "pointer", fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: isActive ? "#C9A84C" : "rgba(240,230,211,0.55)", transition: "color 0.25s" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#C9A84C")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = isActive ? "#C9A84C" : "rgba(240,230,211,0.55)")}>
                    {item.label}
                    {hasChildren && <ChevronDown size={10} style={{ transition: "transform 0.2s", transform: dropdown === item.id ? "rotate(180deg)" : "rotate(0)" }} />}
                  </button>
                  {/* Dropdown */}
                  <AnimatePresence>
                    {hasChildren && dropdown === item.id && (
                      <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 4 }} transition={{ duration: 0.18 }}
                        style={{ position: "absolute", top: "100%", left: "0", background: "rgba(18,15,10,0.98)", border: "1px solid rgba(201,168,76,0.2)", minWidth: "180px", padding: "6px 0", backdropFilter: "blur(16px)" }}>
                        {item.children?.map((child) => (
                          <button key={child.id} onClick={() => navigate(child.id)}
                            style={{ display: "block", width: "100%", padding: "10px 18px", background: "none", border: "none", cursor: "pointer", fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.18em", textTransform: "uppercase", color: currentPage === child.id ? "#C9A84C" : "rgba(240,230,211,0.5)", textAlign: "left", transition: "all 0.2s" }}
                            onMouseEnter={(e) => { e.currentTarget.style.color = "#C9A84C"; e.currentTarget.style.paddingLeft = "22px"; }}
                            onMouseLeave={(e) => { e.currentTarget.style.color = currentPage === child.id ? "#C9A84C" : "rgba(240,230,211,0.5)"; e.currentTarget.style.paddingLeft = "18px"; }}>
                            {child.label}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* CTA buttons */}
          <div style={{ display: "flex", gap: "10px", marginLeft: "20px" }}>
            {isMemberPage ? (
              <button onClick={() => navigate("home")}
                style={{ padding: "8px 18px", background: "transparent", border: "1px solid rgba(201,168,76,0.3)", color: "rgba(240,230,211,0.55)", fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase", cursor: "pointer", transition: "all 0.25s" }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#C9A84C"; e.currentTarget.style.color = "#C9A84C"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.3)"; e.currentTarget.style.color = "rgba(240,230,211,0.55)"; }}>
                Public Site
              </button>
            ) : (
              <>
                <button onClick={() => navigate("dashboard")}
                  style={{ padding: "8px 18px", background: "transparent", border: "1px solid rgba(201,168,76,0.3)", color: "rgba(240,230,211,0.55)", fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase", cursor: "pointer", transition: "all 0.25s" }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#C9A84C"; e.currentTarget.style.color = "#C9A84C"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.3)"; e.currentTarget.style.color = "rgba(240,230,211,0.55)"; }}>
                  Sign In
                </button>
                <button onClick={() => navigate("dashboard")}
                  style={{ padding: "8px 18px", background: "rgba(201,168,76,0.12)", border: "1px solid #C9A84C", color: "#C9A84C", fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase", cursor: "pointer", transition: "all 0.25s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(201,168,76,0.22)")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(201,168,76,0.12)")}>
                  Join Club
                </button>
              </>
            )}
          </div>

          {/* Mobile hamburger */}
          <button onClick={() => setMobileOpen(!mobileOpen)}
            style={{ display: "none", background: "none", border: "none", color: "#C9A84C", cursor: "pointer", marginLeft: "16px", padding: "4px" }}
            className="mobile-menu-btn">
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} style={{ overflow: "hidden", borderTop: "1px solid rgba(201,168,76,0.1)" }}>
              <div style={{ padding: "16px 40px 24px", display: "flex", flexDirection: "column", gap: "4px" }}>
                {navItems.map((item) => (
                  <button key={item.id} onClick={() => navigate(item.id)}
                    style={{ padding: "12px 0", background: "none", border: "none", borderBottom: "1px solid rgba(201,168,76,0.07)", cursor: "pointer", fontFamily: "'Cormorant SC', serif", fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", color: currentPage === item.id ? "#C9A84C" : "rgba(240,230,211,0.5)", textAlign: "left" }}>
                    {item.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
      {/* Spacer */}
      <div style={{ height: "68px" }} />
    </>
  );
}
