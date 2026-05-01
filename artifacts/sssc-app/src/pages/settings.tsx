import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, Lock, Bell, Palette, CreditCard, Shield, HelpCircle, Check, X } from "lucide-react";

const TABS = [
  { id: "profile", label: "Profile", icon: User },
  { id: "privacy", label: "Privacy", icon: Lock },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "security", label: "Security", icon: Shield },
  { id: "billing", label: "Billing", icon: CreditCard },
  { id: "help", label: "Help", icon: HelpCircle },
];

function Toggle({ on, onChange }: { on: boolean; onChange: () => void }) {
  return (
    <button onClick={onChange}
      style={{ width: "44px", height: "24px", borderRadius: "12px", background: on ? "rgba(201,168,76,0.25)" : "rgba(240,230,211,0.1)", border: `1px solid ${on ? "rgba(201,168,76,0.5)" : "rgba(240,230,211,0.12)"}`, cursor: "pointer", position: "relative", transition: "all 0.3s", flexShrink: 0 }}>
      <motion.div animate={{ x: on ? 22 : 2 }} transition={{ type: "spring", stiffness: 400, damping: 28 }}
        style={{ width: "18px", height: "18px", borderRadius: "9px", background: on ? "#C9A84C" : "rgba(240,230,211,0.3)", position: "absolute", top: "2px" }} />
    </button>
  );
}

function SettingRow({ label, description, children }: { label: string; description?: string; children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", padding: "18px 0", borderBottom: "1px solid rgba(201,168,76,0.07)" }}>
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "14px", color: "#F0E6D3", marginBottom: description ? "4px" : 0 }}>{label}</div>
        {description && <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "11px", color: "rgba(240,230,211,0.4)", lineHeight: 1.6 }}>{description}</div>}
      </div>
      <div style={{ flexShrink: 0 }}>{children}</div>
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "8px", marginTop: "32px" }}>
      <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.3em", color: "#C9A84C", textTransform: "uppercase" }}>{children}</span>
      <div style={{ flex: 1, height: "1px", background: "rgba(201,168,76,0.1)" }} />
    </div>
  );
}

export default function Settings() {
  const [activeTab, setActiveTab] = useState("profile");
  const [saved, setSaved] = useState(false);
  const [showDelete, setShowDelete] = useState(false);

  const [profile, setProfile] = useState({ displayName: "Sarah Mitchell", username: "@sultry_sarah", bio: "Founder of SSSC. Curator of exceptional experiences and intimate connections.", location: "Los Angeles, CA", website: "sultrysarahsocialclub.com" });
  const [privacy, setPrivacy] = useState({ profileVisible: true, showLocation: true, allowMessages: true, showActivity: false, optInDirectory: true });
  const [notifs, setNotifs] = useState({ newMessage: true, eventReminder: true, newConnection: true, weeklyDigest: false, promotions: false, smsAlerts: false });
  const [appearance, setAppearance] = useState({ compactMode: false, reducedMotion: false });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const inputStyle = {
    width: "100%", padding: "11px 14px", background: "rgba(24,21,15,0.8)",
    border: "1px solid rgba(201,168,76,0.2)", color: "#F0E6D3",
    fontFamily: "'Montserrat', sans-serif", fontSize: "13px",
    outline: "none", transition: "border-color 0.25s",
  };

  const tabContent: Record<string, React.ReactNode> = {
    profile: (
      <div>
        <SectionTitle>Personal Information</SectionTitle>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "14px" }}>
          {[{ label: "Display Name", key: "displayName" as const }, { label: "Username", key: "username" as const }].map(({ label, key }) => (
            <div key={key}>
              <label style={{ fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.22em", color: "rgba(240,230,211,0.4)", textTransform: "uppercase", display: "block", marginBottom: "7px" }}>{label}</label>
              <input value={profile[key]} onChange={(e) => setProfile((p) => ({ ...p, [key]: e.target.value }))} style={inputStyle}
                onFocus={(e) => (e.currentTarget.style.borderColor = "#C9A84C")}
                onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(201,168,76,0.2)")} />
            </div>
          ))}
        </div>
        {[{ label: "Bio", key: "bio" as const, area: true }, { label: "Location", key: "location" as const }, { label: "Website", key: "website" as const }].map(({ label, key, area }) => (
          <div key={key} style={{ marginBottom: "14px" }}>
            <label style={{ fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.22em", color: "rgba(240,230,211,0.4)", textTransform: "uppercase", display: "block", marginBottom: "7px" }}>{label}</label>
            {area ? (
              <textarea value={profile[key as keyof typeof profile]} onChange={(e) => setProfile((p) => ({ ...p, [key]: e.target.value }))} rows={3}
                style={{ ...inputStyle, resize: "vertical", lineHeight: 1.6 }}
                onFocus={(e) => (e.currentTarget.style.borderColor = "#C9A84C")}
                onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(201,168,76,0.2)")} />
            ) : (
              <input value={profile[key as keyof typeof profile]} onChange={(e) => setProfile((p) => ({ ...p, [key]: e.target.value }))} style={inputStyle}
                onFocus={(e) => (e.currentTarget.style.borderColor = "#C9A84C")}
                onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(201,168,76,0.2)")} />
            )}
          </div>
        ))}
        <SectionTitle>Membership</SectionTitle>
        <div style={{ padding: "18px 20px", background: "rgba(201,168,76,0.06)", border: "1px solid rgba(201,168,76,0.2)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px", color: "#C9A84C", marginBottom: "4px" }}>Elite Member</div>
            <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "11px", color: "rgba(240,230,211,0.4)" }}>Member since January 2023 · 1,250 points earned</div>
          </div>
          <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "8px", letterSpacing: "0.25em", color: "#C9A84C", border: "1px solid rgba(201,168,76,0.4)", padding: "4px 10px", textTransform: "uppercase" }}>Elite</span>
        </div>
      </div>
    ),
    privacy: (
      <div>
        <SectionTitle>Visibility</SectionTitle>
        <SettingRow label="Profile Visibility" description="Allow other members to view your profile page">
          <Toggle on={privacy.profileVisible} onChange={() => setPrivacy((p) => ({ ...p, profileVisible: !p.profileVisible }))} />
        </SettingRow>
        <SettingRow label="Show Location" description="Display your city on your profile">
          <Toggle on={privacy.showLocation} onChange={() => setPrivacy((p) => ({ ...p, showLocation: !p.showLocation }))} />
        </SettingRow>
        <SettingRow label="Activity Status" description="Show when you are online to other members">
          <Toggle on={privacy.showActivity} onChange={() => setPrivacy((p) => ({ ...p, showActivity: !p.showActivity }))} />
        </SettingRow>
        <SectionTitle>Connection Preferences</SectionTitle>
        <SettingRow label="Allow Messages" description="Permit verified members to send you private messages">
          <Toggle on={privacy.allowMessages} onChange={() => setPrivacy((p) => ({ ...p, allowMessages: !p.allowMessages }))} />
        </SettingRow>
        <SettingRow label="Members Directory" description="Include your profile in the curated members directory">
          <Toggle on={privacy.optInDirectory} onChange={() => setPrivacy((p) => ({ ...p, optInDirectory: !p.optInDirectory }))} />
        </SettingRow>
        <SectionTitle>Data</SectionTitle>
        <SettingRow label="Download My Data" description="Request a full export of your account data">
          <button style={{ padding: "8px 16px", background: "transparent", border: "1px solid rgba(201,168,76,0.3)", color: "rgba(240,230,211,0.6)", fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase", cursor: "pointer", transition: "all 0.2s" }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#C9A84C"; e.currentTarget.style.color = "#C9A84C"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.3)"; e.currentTarget.style.color = "rgba(240,230,211,0.6)"; }}>
            Request Export
          </button>
        </SettingRow>
      </div>
    ),
    notifications: (
      <div>
        <SectionTitle>In-App</SectionTitle>
        <SettingRow label="New Messages" description="Notify when you receive a new private message">
          <Toggle on={notifs.newMessage} onChange={() => setNotifs((p) => ({ ...p, newMessage: !p.newMessage }))} />
        </SettingRow>
        <SettingRow label="Event Reminders" description="24-hour reminders for events you've registered for">
          <Toggle on={notifs.eventReminder} onChange={() => setNotifs((p) => ({ ...p, eventReminder: !p.eventReminder }))} />
        </SettingRow>
        <SettingRow label="New Connections" description="Notify when a member accepts your connection request">
          <Toggle on={notifs.newConnection} onChange={() => setNotifs((p) => ({ ...p, newConnection: !p.newConnection }))} />
        </SettingRow>
        <SectionTitle>Email</SectionTitle>
        <SettingRow label="Weekly Digest" description="A curated summary of club activity every Sunday">
          <Toggle on={notifs.weeklyDigest} onChange={() => setNotifs((p) => ({ ...p, weeklyDigest: !p.weeklyDigest }))} />
        </SettingRow>
        <SettingRow label="Promotions & News" description="Exclusive offers and club announcements via email">
          <Toggle on={notifs.promotions} onChange={() => setNotifs((p) => ({ ...p, promotions: !p.promotions }))} />
        </SettingRow>
        <SectionTitle>SMS</SectionTitle>
        <SettingRow label="SMS Alerts" description="Urgent event and security notifications by text">
          <Toggle on={notifs.smsAlerts} onChange={() => setNotifs((p) => ({ ...p, smsAlerts: !p.smsAlerts }))} />
        </SettingRow>
      </div>
    ),
    appearance: (
      <div>
        <SectionTitle>Display</SectionTitle>
        <SettingRow label="Compact Mode" description="Reduce spacing to show more content at once">
          <Toggle on={appearance.compactMode} onChange={() => setAppearance((p) => ({ ...p, compactMode: !p.compactMode }))} />
        </SettingRow>
        <SettingRow label="Reduce Motion" description="Minimize animations for accessibility">
          <Toggle on={appearance.reducedMotion} onChange={() => setAppearance((p) => ({ ...p, reducedMotion: !p.reducedMotion }))} />
        </SettingRow>
        <SectionTitle>Theme</SectionTitle>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "10px" }}>
          {["Dark Gold", "Midnight", "Classic"].map((theme, i) => (
            <div key={theme} onClick={() => {}} style={{ padding: "16px 12px", border: `1px solid ${i === 0 ? "#C9A84C" : "rgba(201,168,76,0.15)"}`, background: i === 0 ? "rgba(201,168,76,0.07)" : "transparent", cursor: "pointer", textAlign: "center", transition: "all 0.2s" }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(201,168,76,0.4)")}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = i === 0 ? "#C9A84C" : "rgba(201,168,76,0.15)")}>
              <div style={{ width: "28px", height: "28px", margin: "0 auto 10px", background: ["#C9A84C", "#1a1625", "#2d1a0e"][i], border: "1px solid rgba(255,255,255,0.1)" }} />
              <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.18em", color: i === 0 ? "#C9A84C" : "rgba(240,230,211,0.4)", textTransform: "uppercase" }}>{theme}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    security: (
      <div>
        <SectionTitle>Password</SectionTitle>
        {["Current Password", "New Password", "Confirm New Password"].map((label) => (
          <div key={label} style={{ marginBottom: "12px" }}>
            <label style={{ fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.22em", color: "rgba(240,230,211,0.4)", textTransform: "uppercase", display: "block", marginBottom: "7px" }}>{label}</label>
            <input type="password" style={inputStyle}
              onFocus={(e) => (e.currentTarget.style.borderColor = "#C9A84C")}
              onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(201,168,76,0.2)")} />
          </div>
        ))}
        <SectionTitle>Two-Factor Authentication</SectionTitle>
        <SettingRow label="Authenticator App" description="Use an app like Google Authenticator for 2FA">
          <button style={{ padding: "8px 16px", background: "rgba(201,168,76,0.1)", border: "1px solid #C9A84C", color: "#C9A84C", fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase", cursor: "pointer" }}>
            Enable
          </button>
        </SettingRow>
        <SectionTitle>Sessions</SectionTitle>
        <SettingRow label="Active Sessions" description="Manage where you are currently logged in">
          <button style={{ padding: "8px 16px", background: "transparent", border: "1px solid rgba(201,168,76,0.3)", color: "rgba(240,230,211,0.6)", fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase", cursor: "pointer", transition: "all 0.2s" }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#C9A84C"; e.currentTarget.style.color = "#C9A84C"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.3)"; e.currentTarget.style.color = "rgba(240,230,211,0.6)"; }}>
            View All
          </button>
        </SettingRow>
        <SectionTitle>Danger Zone</SectionTitle>
        <div style={{ padding: "20px", background: "rgba(239,68,68,0.05)", border: "1px solid rgba(239,68,68,0.18)" }}>
          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "14px", color: "rgba(240,230,211,0.7)", marginBottom: "6px" }}>Delete Account</div>
          <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "11px", color: "rgba(240,230,211,0.35)", lineHeight: 1.6, marginBottom: "14px" }}>This action permanently removes all your data and cannot be undone.</div>
          <button onClick={() => setShowDelete(true)} style={{ padding: "9px 18px", background: "transparent", border: "1px solid rgba(239,68,68,0.4)", color: "rgba(239,68,68,0.7)", fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase", cursor: "pointer", transition: "all 0.2s" }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(239,68,68,0.75)"; e.currentTarget.style.color = "#ef4444"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(239,68,68,0.4)"; e.currentTarget.style.color = "rgba(239,68,68,0.7)"; }}>
            Delete Account
          </button>
        </div>
      </div>
    ),
    billing: (
      <div>
        <SectionTitle>Current Plan</SectionTitle>
        <div style={{ padding: "24px", background: "rgba(201,168,76,0.06)", border: "1px solid rgba(201,168,76,0.25)", marginBottom: "24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", color: "#C9A84C", marginBottom: "6px" }}>Elite Membership</div>
              <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "12px", color: "rgba(240,230,211,0.45)", lineHeight: 1.65 }}>Full access to all events, unlimited messaging, priority invitations, and exclusive member benefits.</div>
            </div>
            <div style={{ textAlign: "right", flexShrink: 0, marginLeft: "20px" }}>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "28px", color: "#F0E6D3", lineHeight: 1 }}>$99</div>
              <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", color: "rgba(240,230,211,0.35)", marginTop: "2px" }}>/ month</div>
            </div>
          </div>
          <div style={{ marginTop: "16px", paddingTop: "16px", borderTop: "1px solid rgba(201,168,76,0.12)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "11px", color: "rgba(240,230,211,0.4)" }}>Next billing: June 1, 2024</span>
            <button style={{ padding: "7px 14px", background: "transparent", border: "1px solid rgba(201,168,76,0.3)", color: "rgba(240,230,211,0.55)", fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.18em", textTransform: "uppercase", cursor: "pointer", transition: "all 0.2s" }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#C9A84C"; e.currentTarget.style.color = "#C9A84C"; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.3)"; e.currentTarget.style.color = "rgba(240,230,211,0.55)"; }}>
              Manage Plan
            </button>
          </div>
        </div>
        <SectionTitle>Payment Method</SectionTitle>
        <div style={{ padding: "16px 20px", background: "rgba(24,21,15,0.7)", border: "1px solid rgba(201,168,76,0.12)", display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
          <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
            <div style={{ width: "40px", height: "26px", background: "rgba(201,168,76,0.12)", border: "1px solid rgba(201,168,76,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <CreditCard size={14} style={{ color: "#C9A84C" }} />
            </div>
            <div>
              <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "13px", color: "#F0E6D3" }}>•••• •••• •••• 4242</div>
              <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", color: "rgba(240,230,211,0.38)" }}>Expires 12/26</div>
            </div>
          </div>
          <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.18em", color: "#C9A84C", border: "1px solid rgba(201,168,76,0.3)", padding: "3px 8px", textTransform: "uppercase" }}>Default</span>
        </div>
        <button style={{ padding: "10px 20px", background: "transparent", border: "1px solid rgba(201,168,76,0.25)", color: "rgba(240,230,211,0.5)", fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase", cursor: "pointer", transition: "all 0.2s" }}
          onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#C9A84C"; e.currentTarget.style.color = "#C9A84C"; }}
          onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.25)"; e.currentTarget.style.color = "rgba(240,230,211,0.5)"; }}>
          + Add Payment Method
        </button>
      </div>
    ),
    help: (
      <div>
        <SectionTitle>Support</SectionTitle>
        {[
          { title: "Contact Support", desc: "Reach our team for personalized assistance with your membership or account." },
          { title: "Community Guidelines", desc: "Review the standards and expectations for all members of our exclusive club." },
          { title: "Event Policies", desc: "Understand cancellation, refund, and conduct policies for club events." },
          { title: "Privacy Policy", desc: "Read how we handle and protect your personal information." },
          { title: "Terms of Service", desc: "Review the full terms governing your membership and use of the platform." },
        ].map((item) => (
          <div key={item.title} style={{ padding: "18px 0", borderBottom: "1px solid rgba(201,168,76,0.07)", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "20px", cursor: "pointer" }}
            onMouseEnter={(e) => (e.currentTarget.style.paddingLeft = "4px")}
            onMouseLeave={(e) => (e.currentTarget.style.paddingLeft = "0")}>
            <div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "14px", color: "#F0E6D3", marginBottom: "4px", transition: "color 0.2s" }}>{item.title}</div>
              <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "11px", color: "rgba(240,230,211,0.38)", lineHeight: 1.6 }}>{item.desc}</div>
            </div>
            <span style={{ color: "rgba(201,168,76,0.4)", fontSize: "18px", flexShrink: 0 }}>›</span>
          </div>
        ))}
        <div style={{ marginTop: "32px", padding: "20px", background: "rgba(201,168,76,0.05)", border: "1px solid rgba(201,168,76,0.12)", textAlign: "center" }}>
          <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.22em", color: "rgba(240,230,211,0.35)", textTransform: "uppercase", marginBottom: "6px" }}>Version</div>
          <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "12px", color: "rgba(240,230,211,0.25)" }}>Sultry Sarah's Social Club · v2.4.1</div>
        </div>
      </div>
    ),
  };

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#0D0A07", color: "#F0E6D3" }}>
      {/* Header */}
      <div style={{ borderBottom: "1px solid rgba(201,168,76,0.1)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "64px 40px 48px" }}>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
              <div style={{ height: "1px", width: "40px", background: "linear-gradient(to right, transparent, #C9A84C)" }} />
              <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.4em", color: "#C9A84C", textTransform: "uppercase" }}>Account Management</span>
            </div>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 4vw, 52px)", fontWeight: 900, color: "#F0E6D3", lineHeight: 1.1 }}>Settings</h1>
          </motion.div>
        </div>
      </div>

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "40px 40px 80px" }}>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
          style={{ display: "grid", gridTemplateColumns: "220px 1fr", gap: "32px" }}>

          {/* Sidebar */}
          <div style={{ position: "sticky", top: "80px", alignSelf: "start" }}>
            <nav style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                    style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 16px", background: isActive ? "rgba(201,168,76,0.08)" : "transparent", border: `1px solid ${isActive ? "rgba(201,168,76,0.25)" : "transparent"}`, borderLeft: `2px solid ${isActive ? "#C9A84C" : "transparent"}`, color: isActive ? "#C9A84C" : "rgba(240,230,211,0.45)", cursor: "pointer", fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.18em", textTransform: "uppercase", textAlign: "left", transition: "all 0.22s" }}
                    onMouseEnter={(e) => { if (!isActive) { e.currentTarget.style.color = "rgba(240,230,211,0.75)"; e.currentTarget.style.background = "rgba(201,168,76,0.04)"; } }}
                    onMouseLeave={(e) => { if (!isActive) { e.currentTarget.style.color = "rgba(240,230,211,0.45)"; e.currentTarget.style.background = "transparent"; } }}>
                    <Icon size={13} />
                    {tab.label}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Content */}
          <div>
            <AnimatePresence mode="wait">
              <motion.div key={activeTab} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -4 }} transition={{ duration: 0.25 }}
                style={{ background: "rgba(18,15,10,0.6)", border: "1px solid rgba(201,168,76,0.12)", padding: "32px" }}>
                {tabContent[activeTab]}

                {/* Save button */}
                {["profile", "privacy", "notifications", "appearance", "security"].includes(activeTab) && (
                  <div style={{ marginTop: "32px", paddingTop: "20px", borderTop: "1px solid rgba(201,168,76,0.1)", display: "flex", justifyContent: "flex-end" }}>
                    <AnimatePresence mode="wait">
                      {saved ? (
                        <motion.div key="saved" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                          style={{ padding: "11px 24px", background: "rgba(74,222,128,0.1)", border: "1px solid rgba(74,222,128,0.4)", color: "#4ade80", fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", display: "flex", alignItems: "center", gap: "8px" }}>
                          <Check size={12} /> Saved
                        </motion.div>
                      ) : (
                        <motion.button key="save" onClick={handleSave}
                          style={{ padding: "11px 28px", background: "rgba(201,168,76,0.12)", border: "1px solid #C9A84C", color: "#C9A84C", fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.22em", textTransform: "uppercase", cursor: "pointer", transition: "all 0.22s" }}
                          onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(201,168,76,0.22)")}
                          onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(201,168,76,0.12)")}>
                          Save Changes
                        </motion.button>
                      )}
                    </AnimatePresence>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      {/* Delete confirmation modal */}
      <AnimatePresence>
        {showDelete && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ position: "fixed", inset: 0, zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: "24px", background: "rgba(8,6,4,0.9)", backdropFilter: "blur(12px)" }}
            onClick={() => setShowDelete(false)}>
            <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              style={{ background: "#18150f", border: "1px solid rgba(239,68,68,0.3)", maxWidth: "400px", width: "100%", padding: "36px 32px", position: "relative" }}>
              <button onClick={() => setShowDelete(false)} style={{ position: "absolute", top: "16px", right: "16px", background: "none", border: "none", color: "rgba(240,230,211,0.35)", cursor: "pointer" }}><X size={15} /></button>
              <div style={{ textAlign: "center", marginBottom: "24px" }}>
                <div style={{ fontSize: "36px", marginBottom: "16px" }}>⚠️</div>
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", color: "#F0E6D3", marginBottom: "12px" }}>Delete Account</h2>
                <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "13px", color: "rgba(240,230,211,0.55)", lineHeight: 1.7 }}>This will permanently delete your account and all associated data. This action cannot be undone.</p>
              </div>
              <div style={{ display: "flex", gap: "12px" }}>
                <button onClick={() => setShowDelete(false)}
                  style={{ flex: 1, padding: "11px", background: "transparent", border: "1px solid rgba(201,168,76,0.25)", color: "rgba(240,230,211,0.6)", fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.18em", textTransform: "uppercase", cursor: "pointer" }}>
                  Cancel
                </button>
                <button onClick={() => setShowDelete(false)}
                  style={{ flex: 1, padding: "11px", background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.5)", color: "#ef4444", fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.18em", textTransform: "uppercase", cursor: "pointer" }}>
                  Delete
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
