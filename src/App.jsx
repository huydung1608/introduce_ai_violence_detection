import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Shield, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import '../src/styles/globals.css'
import HeroSection from "@/components/ui/HeroSection";
import StatsSection from "@/components/ui/StatsSection";
import PipelineSection from "@/components/ui/PipelineSection";
import DemoSection from "@/components/ui/DemoSection";
import BenefitsSection from "@/components/ui/BenefitsSection";
import TeamSection from "@/components/ui/TeamSection";
import ContactSection from "@/components/ui/ContactSection";
// App Component
function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const sections = ["#home", "#stats", "#pipeline", "#demo", "#benefits", "#team", "#contact"]; 
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const fromTop = window.scrollY + 90;
      for (const id of sections) {
        const el = document.querySelector(id);
        if (!el) continue;
        const top = el.offsetTop;
        const bottom = top + el.offsetHeight;
        if (fromTop >= top && fromTop < bottom) {
          setActive(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { label: "Home", href: "#home" },
    { label: "Stats", href: "#stats" },
    { label: "Pipeline", href: "#pipeline" },
    { label: "Demo", href: "#demo" },
    { label: "Benefits", href: "#benefits" },
    { label: "Team", href: "#team" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <>
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glassmorphism backdrop-blur-20" : "bg-transparent"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div
            className="flex items-center space-x-3"
            whileHover={{ scale: 1.05 }}
          >
            <div className="w-10 h-10 bg-gradient-to-r from-[#00E5FF] to-[#FF2D92] rounded-lg flex items-center justify-center">
              <Shield size={24} className="text-white" />
            </div>
            <span className="text-xl font-bold text-white font-['Orbitron']">
              AI Security
            </span>
          </motion.div>

          {/* Desktop App */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item, index) => (
              <motion.a
                key={index}
                href={item.href}
                className={`nav-link ${active === item.href ? 'nav-link-active' : ''} text-white/80 hover:text-[#00E5FF] transition-colors duration-300 text-sm font-medium`}
                whileHover={{ y: -2 }}
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector(item.href)?.scrollIntoView({
                    behavior: "smooth",
                  });
                }}
              >
                {item.label}
              </motion.a>
            ))}
            {/* <Button
              size="sm"
              className="bg-gradient-to-r from-[#00E5FF] to-[#0A84FF] hover:from-[#0A84FF] hover:to-[#00E5FF] text-[#0A0A23] font-bold border-0 shadow-lg shadow-[#00E5FF]/20"
            >
              Get Started
            </Button> */}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <motion.div
          className={`md:hidden overflow-hidden ${
            isOpen ? "max-h-screen" : "max-h-0"
          }`}
          transition={{ duration: 0.3 }}
        >
          <div className="py-4 space-y-4">
            {navItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                className="block text-white/80 hover:text-[#00E5FF] transition-colors duration-300 text-sm font-medium py-2"
                onClick={(e) => {
                  e.preventDefault();
                  setIsOpen(false);
                  document.querySelector(item.href)?.scrollIntoView({
                    behavior: "smooth",
                  });
                }}
              >
                {item.label}
              </a>
            ))}
            <Button
              size="sm"
              className="w-full bg-gradient-to-r from-[#00E5FF] to-[#0A84FF] hover:from-[#0A84FF] hover:to-[#00E5FF] text-[#0A0A23] font-bold border-0"
            >
              Get Started
            </Button>
          </div>
        </motion.div>
      </div>
    </motion.nav>

    {/* Page Sections */}
    <main className="pt-20">
      <div id="home"><HeroSection /></div>
      <div id="stats"><StatsSection /></div>
      <div id="pipeline"><PipelineSection /></div>
      <div id="demo"><DemoSection /></div>
      <div id="benefits"><BenefitsSection /></div>
      <div id="team"><TeamSection /></div>
      <div id="contact"><ContactSection /></div>
    </main>
    </>
  );
}

export default App;
