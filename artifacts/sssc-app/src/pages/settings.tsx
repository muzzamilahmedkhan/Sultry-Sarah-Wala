import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, Shield, Bell, Globe, Lock, CreditCard, HelpCircle, LogOut, Save, X, Check } from "lucide-react";

interface Settings {
  profile: { username: string; email: string; firstName: string; lastName: string; bio: string; location: string; website: string; phone: string };
  privacy: { profileVisibility: string; showEmail: boolean; showPhone: boolean; showLocation: boolean; allowMessages: boolean; appearInDirectory: boolean; showOnlineStatus: boolean };
  notifications: { emailNotifications: boolean; pushNotifications: boolean; messageNotifications: boolean; eventNotifications: boolean; connectionNotifications: boolean; achievementNotifications: boolean; weeklyDigest: boolean };
  security: { twoFactorAuth: boolean; loginAlerts: boolean; sessionTimeout: number };
}

const TABS = [
  { id: "profile", label: "Profile", icon: User },
  { id: "privacy", label: "Privacy", icon: Shield },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "appearance", label: "Appearance", icon: Globe },
  { id: "security", label: "Security", icon: Lock },
  { id: "billing", label: "Billing", icon: CreditCard },
  { id: "help", label: "Help", icon: HelpCircle },
];

const INITIAL: Settings = {
  profile: { username: "sarah_member", email: "sarah@sultrysarah.com", firstName: "Sarah", lastName: "Johnson", bio: "Sophisticated and elegant member of the Sultry Sarah community.", location: "New York, NY", website: "https://sultrysarah.com", phone: "+1 (555) 123-4567" },
  privacy: { profileVisibility: "members", showEmail: false, showPhone: false, showLocation: true, allowMessages: true, appearInDirectory: true, showOnlineStatus: true },
  notifications: { emailNotifications: true, pushNotifications: true, messageNotifications: true, eventNotifications: true, connectionNotifications: true, achievementNotifications: true, weeklyDigest: false },
  security: { twoFactorAuth: false, loginAlerts: true, sessionTimeout: 24 },
};

function LuxuryInput({ label, value, onChange, type = "text", placeholder }: { label: string; value: string; onChange: (v: string) => void; type?: string; placeholder?: string }) {
  return (
    <div>
      <label style={{ display: "block", fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.2em", color: "#C9A84C", textTransform: "uppercase", marginBottom: "8px" }}>{label}</label>
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
        style={{ width: "100%", padding: "11px 14px", background: "rgba(26,20,6,0.8)", border: "1px solid rgba(201,168,76,0.2)", color: "#F0E6D3", fontFamily: "'Montserrat', sans-serif", fontSize: "13px", outline: "none", transition: "border-color 0.3s" }}
        onFocus={(e) => (e.currentTarget.style.borderColor = "#C9A84C")}
        onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(201,168,76,0.2)")} />
    </div>
  );
}

function LuxuryToggle({ label, description, checked, onChange }: { label: string; description?: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-start justify-between py-4" style={{ borderBottom: "1px solid rgba(201,168,76,0.08)" }}>
      <div style={{ flex: 1, marginRight: "16px" }}>
        <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "13px", color: "rgba(240,230,211,0.85)", marginBottom: "2px" }}>{label}</div>
        {description && <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "11px", color: "rgba(240,230,211,0.35)", lineHeight: 1.5 }}>{description}</div>}
      </div>
      <button onClick={() => onChange(!checked)} style={{ width: "44px", height: "24px", borderRadius: "12px", background: checked ? "rgba(201,168,76,0.3)" : "rgba(201,168,76,0.08)", border: `1px solid ${checked ? "#C9A84C" : "rgba(201,168,76,0.2)"}`, cursor: "pointer", position: "relative", flexShrink: 0, transition: "all 0.3s" }}>
        <div style={{ position: "absolute", top: "3px", left: checked ? "22px" : "3px", width: "16px", height: "16px", background: checked ? "#C9A84C" : "rgba(201,168,76,0.4)", borderRadius: "50%", transition: "left 0.3s, background 0.3s" }} />
      </button>
    </div>
  );
}

function SectionHeader({ title }: { title: string }) {
  return (
    <div className="mb-6">
      <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", fontWeight: 600, color: "#F0E6D3", marginBottom: "8px" }}>{title}</h3>
      <div style={{ height: "1px", background: "linear-gradient(to right, #C9A84C, transparent)" }} />
    </div>
  );
}

export default function Settings() {
  const [activeTab, setActiveTab] = useState("profile");
  const [settings, setSettings] = useState<Settings>(INITIAL);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved">("idle");
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const update = <K extends keyof Settings>(section: K, field: keyof Settings[K], value: unknown) => {
    setSettings((prev) => ({ ...prev, [section]: { ...prev[section], [field]: value } }));
  };

  const handleSave = () => {
    setSaveStatus("saving");
    setTimeout(() => { setSaveStatus("saved"); setTimeout(() => setSaveStatus("idle"), 2500); }, 1200);
  };

  const activeLabel = TABS.find((t) => t.id === activeTab)?.label || "";

  const renderProfile = () => (
    <div>
      <SectionHeader title="Profile Information" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <LuxuryInput label="First Name" value={settings.profile.firstName} onChange={(v) => update("profile", "firstName", v)} />
        <LuxuryInput label="Last Name" value={settings.profile.lastName} onChange={(v) => update("profile", "lastName", v)} />
        <LuxuryInput label="Username" value={settings.profile.username} onChange={(v) => update("profile", "username", v)} />
        <LuxuryInput label="Email" type="email" value={settings.profile.email} onChange={(v) => update("profile", "email", v)} />
        <LuxuryInput label="Phone" type="tel" value={settings.profile.phone} onChange={(v) => update("profile", "phone", v)} />
        <LuxuryInput label="Location" value={settings.profile.location} onChange={(v) => update("profile", "location", v)} />
        <LuxuryInput label="Website" value={settings.profile.website} onChange={(v) => update("profile", "website", v)} />
        <div className="md:col-span-2">
          <label style={{ display: "block", fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.2em", color: "#C9A84C", textTransform: "uppercase", marginBottom: "8px" }}>Bio</label>
          <textarea value={settings.profile.bio} onChange={(e) => update("profile", "bio", e.target.value)} rows={4} style={{ width: "100%", padding: "11px 14px", background: "rgba(26,20,6,0.8)", border: "1px solid rgba(201,168,76,0.2)", color: "#F0E6D3", fontFamily: "'Montserrat', sans-serif", fontSize: "13px", outline: "none", resize: "none", lineHeight: 1.6, transition: "border-color 0.3s" }} onFocus={(e) => (e.currentTarget.style.borderColor = "#C9A84C")} onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(201,168,76,0.2)")} />
        </div>
      </div>
    </div>
  );

  const renderPrivacy = () => (
    <div>
      <SectionHeader title="Privacy Settings" />
      <div className="mb-6">
        <label style={{ display: "block", fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.2em", color: "#C9A84C", textTransform: "uppercase", marginBottom: "8px" }}>Profile Visibility</label>
        <div className="flex gap-2">
          {[{ value: "public", label: "Public" }, { value: "members", label: "Members Only" }, { value: "private", label: "Private" }].map((opt) => (
            <button key={opt.value} onClick={() => update("privacy", "profileVisibility", opt.value)} style={{ flex: 1, padding: "10px 8px", fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.15em", textTransform: "uppercase", cursor: "pointer", border: `1px solid ${settings.privacy.profileVisibility === opt.value ? "#C9A84C" : "rgba(201,168,76,0.2)"}`, background: settings.privacy.profileVisibility === opt.value ? "rgba(201,168,76,0.1)" : "transparent", color: settings.privacy.profileVisibility === opt.value ? "#C9A84C" : "rgba(240,230,211,0.4)", transition: "all 0.2s" }}>
              {opt.label}
            </button>
          ))}
        </div>
      </div>
      <div>
        <LuxuryToggle label="Show email address" checked={settings.privacy.showEmail} onChange={(v) => update("privacy", "showEmail", v)} />
        <LuxuryToggle label="Show phone number" checked={settings.privacy.showPhone} onChange={(v) => update("privacy", "showPhone", v)} />
        <LuxuryToggle label="Show location" checked={settings.privacy.showLocation} onChange={(v) => update("privacy", "showLocation", v)} />
        <LuxuryToggle label="Allow messages from anyone" checked={settings.privacy.allowMessages} onChange={(v) => update("privacy", "allowMessages", v)} />
        <LuxuryToggle label="Appear in members directory" description="Allow other members to find you in the directory" checked={settings.privacy.appearInDirectory} onChange={(v) => update("privacy", "appearInDirectory", v)} />
        <LuxuryToggle label="Show online status" checked={settings.privacy.showOnlineStatus} onChange={(v) => update("privacy", "showOnlineStatus", v)} />
      </div>
    </div>
  );

  const renderNotifications = () => (
    <div>
      <SectionHeader title="Notification Preferences" />
      <div className="mb-8">
        <h4 style={{ fontFamily: "'Cormorant SC', serif", fontSize: "11px", letterSpacing: "0.2em", color: "rgba(201,168,76,0.6)", textTransform: "uppercase", marginBottom: "4px" }}>Channels</h4>
        <LuxuryToggle label="Email notifications" checked={settings.notifications.emailNotifications} onChange={(v) => update("notifications", "emailNotifications", v)} />
        <LuxuryToggle label="Push notifications" checked={settings.notifications.pushNotifications} onChange={(v) => update("notifications", "pushNotifications", v)} />
      </div>
      <div>
        <h4 style={{ fontFamily: "'Cormorant SC', serif", fontSize: "11px", letterSpacing: "0.2em", color: "rgba(201,168,76,0.6)", textTransform: "uppercase", marginBottom: "4px" }}>Types</h4>
        <LuxuryToggle label="New messages" checked={settings.notifications.messageNotifications} onChange={(v) => update("notifications", "messageNotifications", v)} />
        <LuxuryToggle label="Event updates" checked={settings.notifications.eventNotifications} onChange={(v) => update("notifications", "eventNotifications", v)} />
        <LuxuryToggle label="New connections" checked={settings.notifications.connectionNotifications} onChange={(v) => update("notifications", "connectionNotifications", v)} />
        <LuxuryToggle label="Achievement unlocks" checked={settings.notifications.achievementNotifications} onChange={(v) => update("notifications", "achievementNotifications", v)} />
        <LuxuryToggle label="Weekly digest" description="A curated summary of club activity each week" checked={settings.notifications.weeklyDigest} onChange={(v) => update("notifications", "weeklyDigest", v)} />
      </div>
    </div>
  );

  const renderAppearance = () => (
    <div>
      <SectionHeader title="Appearance" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {[{ label: "Language", options: [{ v: "en", l: "English" }, { v: "fr", l: "French" }, { v: "es", l: "Spanish" }, { v: "de", l: "German" }] },
          { label: "Timezone", options: [{ v: "America/New_York", l: "Eastern Time" }, { v: "America/Chicago", l: "Central Time" }, { v: "America/Los_Angeles", l: "Pacific Time" }, { v: "Europe/London", l: "London" }] },
          { label: "Date Format", options: [{ v: "mm/dd/yyyy", l: "MM/DD/YYYY" }, { v: "dd/mm/yyyy", l: "DD/MM/YYYY" }, { v: "yyyy-mm-dd", l: "YYYY-MM-DD" }] },
          { label: "Time Format", options: [{ v: "12h", l: "12-hour" }, { v: "24h", l: "24-hour" }] },
        ].map(({ label, options }) => (
          <div key={label}>
            <label style={{ display: "block", fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.2em", color: "#C9A84C", textTransform: "uppercase", marginBottom: "8px" }}>{label}</label>
            <div className="relative">
              <select style={{ width: "100%", padding: "11px 36px 11px 14px", background: "rgba(26,20,6,0.8)", border: "1px solid rgba(201,168,76,0.2)", color: "#F0E6D3", fontFamily: "'Montserrat', sans-serif", fontSize: "13px", outline: "none", appearance: "none", cursor: "pointer" }}>
                {options.map((o) => <option key={o.v} value={o.v}>{o.l}</option>)}
              </select>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6">
        <label style={{ display: "block", fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.2em", color: "#C9A84C", textTransform: "uppercase", marginBottom: "10px" }}>Theme</label>
        <div className="flex gap-2">
          {["Dark", "Light", "Auto"].map((t) => (
            <button key={t} style={{ flex: 1, padding: "10px", fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.15em", textTransform: "uppercase", cursor: "pointer", border: `1px solid ${t === "Dark" ? "#C9A84C" : "rgba(201,168,76,0.2)"}`, background: t === "Dark" ? "rgba(201,168,76,0.1)" : "transparent", color: t === "Dark" ? "#C9A84C" : "rgba(240,230,211,0.4)", transition: "all 0.2s" }}>
              {t}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const renderSecurity = () => (
    <div>
      <SectionHeader title="Security" />
      <LuxuryToggle label="Two-factor authentication" description="Add an extra layer of security to your account" checked={settings.security.twoFactorAuth} onChange={(v) => update("security", "twoFactorAuth", v)} />
      <LuxuryToggle label="Login alerts" description="Receive an email when a new device signs in" checked={settings.security.loginAlerts} onChange={(v) => update("security", "loginAlerts", v)} />
      <div className="py-4 mb-4" style={{ borderBottom: "1px solid rgba(201,168,76,0.08)" }}>
        <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "13px", color: "rgba(240,230,211,0.85)", marginBottom: "10px" }}>Session timeout (hours)</div>
        <input type="number" min={1} max={168} value={settings.security.sessionTimeout} onChange={(e) => update("security", "sessionTimeout", parseInt(e.target.value) || 1)} style={{ width: "120px", padding: "9px 12px", background: "rgba(26,20,6,0.8)", border: "1px solid rgba(201,168,76,0.2)", color: "#F0E6D3", fontFamily: "'Montserrat', sans-serif", fontSize: "13px", outline: "none" }} onFocus={(e) => (e.currentTarget.style.borderColor = "#C9A84C")} onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(201,168,76,0.2)")} />
      </div>
      <div className="flex gap-3 mt-6">
        <button style={{ padding: "10px 20px", border: "1px solid rgba(201,168,76,0.3)", background: "transparent", color: "rgba(240,230,211,0.7)", fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", cursor: "pointer" }}>Change Password</button>
        <button style={{ padding: "10px 20px", border: "1px solid rgba(201,168,76,0.3)", background: "transparent", color: "rgba(240,230,211,0.7)", fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", cursor: "pointer" }}>Enable 2FA</button>
      </div>
    </div>
  );

  const renderBilling = () => (
    <div>
      <SectionHeader title="Billing & Membership" />
      <div className="grid gap-4 mb-8">
        <div style={{ padding: "20px", border: "1px solid rgba(201,168,76,0.25)", background: "rgba(20,16,14,0.7)" }}>
          <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.2em", color: "#C9A84C", textTransform: "uppercase", marginBottom: "10px" }}>Current Plan</div>
          <div className="flex items-center justify-between">
            <div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", fontWeight: 700, color: "#F0E6D3" }}>Elite Membership</div>
              <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "12px", color: "rgba(240,230,211,0.5)", marginTop: "4px" }}>Billed monthly</div>
            </div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "26px", color: "#C9A84C" }}>$299<span style={{ fontSize: "14px", fontFamily: "'Montserrat', sans-serif", color: "rgba(240,230,211,0.4)" }}>/mo</span></div>
          </div>
          <button style={{ marginTop: "14px", padding: "9px 20px", border: "1px solid #C9A84C", background: "transparent", color: "#C9A84C", fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", cursor: "pointer" }}>Upgrade Plan</button>
        </div>
        <div style={{ padding: "20px", border: "1px solid rgba(201,168,76,0.15)", background: "rgba(20,16,14,0.7)" }}>
          <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.2em", color: "#C9A84C", textTransform: "uppercase", marginBottom: "10px" }}>Payment Method</div>
          <div className="flex items-center justify-between">
            <div>
              <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "14px", color: "#F0E6D3" }}>•••• •••• •••• 4242</div>
              <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "12px", color: "rgba(240,230,211,0.4)", marginTop: "3px" }}>Expires 12/26</div>
            </div>
            <button style={{ padding: "9px 18px", border: "1px solid rgba(201,168,76,0.3)", background: "transparent", color: "rgba(240,230,211,0.6)", fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.15em", textTransform: "uppercase", cursor: "pointer" }}>Update</button>
          </div>
        </div>
      </div>
      <div className="flex gap-3">
        <button style={{ padding: "10px 18px", border: "1px solid rgba(201,168,76,0.2)", background: "transparent", color: "rgba(240,230,211,0.5)", fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.15em", textTransform: "uppercase", cursor: "pointer" }}>Invoice History</button>
        <button style={{ padding: "10px 18px", border: "1px solid rgba(201,168,76,0.2)", background: "transparent", color: "rgba(240,230,211,0.5)", fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.15em", textTransform: "uppercase", cursor: "pointer" }}>Download Receipts</button>
      </div>
    </div>
  );

  const renderHelp = () => (
    <div>
      <SectionHeader title="Help & Support" />
      <div className="space-y-2 mb-10">
        {["FAQ", "Contact Support", "Community Guidelines", "Terms of Service", "Privacy Policy"].map((link) => (
          <a key={link} href="#" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 16px", border: "1px solid rgba(201,168,76,0.1)", background: "rgba(20,16,14,0.5)", fontFamily: "'Montserrat', sans-serif", fontSize: "13px", color: "rgba(240,230,211,0.7)", textDecoration: "none", transition: "all 0.2s" }} onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.3)"; e.currentTarget.style.color = "#F0E6D3"; }} onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.1)"; e.currentTarget.style.color = "rgba(240,230,211,0.7)"; }}>
            {link}
            <span style={{ color: "#C9A84C", fontSize: "16px" }}>→</span>
          </a>
        ))}
      </div>
      <div style={{ padding: "20px", border: "1px solid rgba(220,50,50,0.2)", background: "rgba(40,10,10,0.5)" }}>
        <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "11px", letterSpacing: "0.2em", color: "rgba(220,50,50,0.7)", textTransform: "uppercase", marginBottom: "8px" }}>Danger Zone</div>
        <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "12px", color: "rgba(240,230,211,0.45)", marginBottom: "14px", lineHeight: 1.6 }}>Once you delete your account, there is no going back. All your data will be permanently removed.</p>
        <button onClick={() => setShowDeleteModal(true)} style={{ padding: "10px 20px", border: "1px solid rgba(220,50,50,0.4)", background: "transparent", color: "rgba(220,50,50,0.7)", fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", cursor: "pointer" }}>Delete Account</button>
      </div>
    </div>
  );

  const tabContent: Record<string, () => JSX.Element> = { profile: renderProfile, privacy: renderPrivacy, notifications: renderNotifications, appearance: renderAppearance, security: renderSecurity, billing: renderBilling, help: renderHelp };

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#0D0A07", color: "#F0E6D3" }}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="mb-10">
          <div className="flex items-center gap-4 mb-3">
            <div className="h-px w-12" style={{ background: "linear-gradient(to right, transparent, #C9A84C)" }} />
            <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "11px", letterSpacing: "0.35em", color: "#C9A84C", textTransform: "uppercase" }}>Account</span>
          </div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 900, color: "#F0E6D3" }}>Settings</h1>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }} style={{ display: "flex", gap: "0", border: "1px solid rgba(201,168,76,0.15)" }}>
          {/* Sidebar */}
          <div style={{ width: "220px", borderRight: "1px solid rgba(201,168,76,0.12)", flexShrink: 0, display: "flex", flexDirection: "column" }}>
            <nav style={{ flex: 1 }}>
              {TABS.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{ width: "100%", display: "flex", alignItems: "center", gap: "10px", padding: "14px 18px", cursor: "pointer", background: activeTab === tab.id ? "rgba(201,168,76,0.08)" : "transparent", borderLeft: activeTab === tab.id ? "2px solid #C9A84C" : "2px solid transparent", border: "none", borderBottom: "1px solid rgba(201,168,76,0.06)", transition: "all 0.2s" }}>
                    <Icon size={14} style={{ color: activeTab === tab.id ? "#C9A84C" : "rgba(201,168,76,0.4)", flexShrink: 0 }} />
                    <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", color: activeTab === tab.id ? "#C9A84C" : "rgba(240,230,211,0.5)" }}>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
            <div style={{ padding: "16px" }}>
              <button style={{ width: "100%", display: "flex", alignItems: "center", gap: "8px", padding: "10px 12px", border: "1px solid rgba(201,168,76,0.15)", background: "transparent", color: "rgba(240,230,211,0.4)", fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.15em", textTransform: "uppercase", cursor: "pointer", transition: "all 0.2s" }} onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.3)"; e.currentTarget.style.color = "rgba(240,230,211,0.7)"; }} onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.15)"; e.currentTarget.style.color = "rgba(240,230,211,0.4)"; }}>
                <LogOut size={12} /> Log Out
              </button>
            </div>
          </div>

          {/* Content */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ padding: "20px 28px", borderBottom: "1px solid rgba(201,168,76,0.1)", display: "flex", alignItems: "center", justifyContent: "space-between", background: "rgba(20,16,14,0.4)" }}>
              <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: 600, color: "#F0E6D3" }}>{activeLabel}</span>
              <AnimatePresence mode="wait">
                {saveStatus !== "idle" && (
                  <motion.div key={saveStatus} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} style={{ display: "flex", alignItems: "center", gap: "6px", fontFamily: "'Montserrat', sans-serif", fontSize: "12px", color: saveStatus === "saved" ? "#4ade80" : "rgba(240,230,211,0.5)" }}>
                    {saveStatus === "saved" && <Check size={12} />}
                    {saveStatus === "saving" ? "Saving..." : "Saved"}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <div style={{ padding: "28px" }}>
              {tabContent[activeTab]?.()}
              {activeTab !== "help" && (
                <div style={{ marginTop: "32px", paddingTop: "20px", borderTop: "1px solid rgba(201,168,76,0.1)" }}>
                  <button onClick={handleSave} disabled={saveStatus === "saving"} style={{ display: "flex", alignItems: "center", gap: "8px", padding: "12px 28px", border: "1px solid #C9A84C", background: saveStatus === "saving" ? "rgba(201,168,76,0.08)" : "transparent", color: "#C9A84C", fontFamily: "'Cormorant SC', serif", fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", cursor: saveStatus === "saving" ? "not-allowed" : "pointer", transition: "all 0.3s", boxShadow: "0 0 12px rgba(201,168,76,0.1)" }}>
                    <Save size={13} /> {saveStatus === "saving" ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Delete Modal */}
      <AnimatePresence>
        {showDeleteModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(13,10,7,0.9)", backdropFilter: "blur(8px)" }} onClick={() => setShowDeleteModal(false)}>
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} onClick={(e) => e.stopPropagation()} style={{ background: "#141010", border: "1px solid rgba(220,50,50,0.3)", maxWidth: "400px", width: "100%", padding: "32px", position: "relative" }}>
              <button onClick={() => setShowDeleteModal(false)} style={{ position: "absolute", top: "16px", right: "16px", background: "none", border: "none", color: "rgba(240,230,211,0.4)", cursor: "pointer" }}><X size={16} /></button>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", fontWeight: 700, color: "#F0E6D3", marginBottom: "12px" }}>Delete Account</h3>
              <div className="h-px mb-5" style={{ background: "linear-gradient(to right, rgba(220,50,50,0.3), transparent)" }} />
              <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "13px", color: "rgba(240,230,211,0.6)", lineHeight: 1.8, marginBottom: "24px" }}>Are you certain? This action is permanent and cannot be undone. All your data, connections, and history will be irretrievably lost.</p>
              <div className="flex gap-3">
                <button onClick={() => setShowDeleteModal(false)} style={{ flex: 1, padding: "11px", border: "1px solid rgba(201,168,76,0.3)", background: "transparent", color: "rgba(240,230,211,0.6)", fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", cursor: "pointer" }}>Cancel</button>
                <button style={{ flex: 1, padding: "11px", border: "1px solid rgba(220,50,50,0.5)", background: "rgba(40,10,10,0.5)", color: "rgba(220,80,80,0.9)", fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", cursor: "pointer" }}>Delete Forever</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
