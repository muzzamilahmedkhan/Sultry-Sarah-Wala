import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import Home from "@/pages/home";
import About from "@/pages/about";
import Contact from "@/pages/contact";
import Board from "@/pages/board";
import Testimonials from "@/pages/testimonials";
import FAQs from "@/pages/faqs";
import Terms from "@/pages/terms";
import Privacy from "@/pages/privacy";
import Dashboard from "@/pages/dashboard";
import MembersDirectory from "@/pages/members-directory";
import BrowseEvents from "@/pages/browse-events";
import Messages from "@/pages/messages";
import Achievements from "@/pages/achievements";
import Settings from "@/pages/settings";

const PUBLIC_PAGES = ["home", "about", "board", "testimonials", "faqs", "contact", "terms", "privacy"];
const NO_FOOTER_PAGES = ["messages"];

function App() {
  const [page, setPage] = useState("home");

  const navigate = (p: string) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderPage = () => {
    switch (page) {
      case "home": return <Home onNavigate={navigate} />;
      case "about": return <About onNavigate={navigate} />;
      case "contact": return <Contact />;
      case "board": return <Board />;
      case "testimonials": return <Testimonials />;
      case "faqs": return <FAQs />;
      case "terms": return <Terms />;
      case "privacy": return <Privacy />;
      case "dashboard": return <Dashboard onNavigate={navigate} />;
      case "directory": return <MembersDirectory />;
      case "events": return <BrowseEvents />;
      case "messages": return <Messages />;
      case "achievements": return <Achievements />;
      case "settings": return <Settings />;
      default: return <Home onNavigate={navigate} />;
    }
  };

  const showFooter = !NO_FOOTER_PAGES.includes(page);

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#0D0A07", display: "flex", flexDirection: "column" }}>
      <Navbar currentPage={page} onNavigate={navigate} />
      <main style={{ flex: 1 }}>
        <motion.div key={page} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }}>
          {renderPage()}
        </motion.div>
      </main>
      {showFooter && <Footer onNavigate={navigate} />}
    </div>
  );
}

export default App;
