import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Globe2, Menu, X, Phone, ChevronDown, Sparkles } from "lucide-react";
import { cn } from "../lib/utils";
import { motion, AnimatePresence } from "motion/react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Countries", href: "/countries" },
    { name: "Eligibility", href: "/eligibility" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-500",
        scrolled ? "py-3" : "py-6"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={cn(
          "flex justify-between items-center px-6 py-3 rounded-2xl transition-all duration-500",
          scrolled ? "glass shadow-lg shadow-black/5" : "bg-transparent"
        )}>
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="bg-brand-vibrant-blue p-2 rounded-xl group-hover:rotate-12 transition-transform">
              <Globe2 className="w-6 h-6 text-white" />
            </div>
            <span className={cn(
              "text-2xl font-black tracking-tighter transition-colors",
              scrolled ? "text-brand-blue" : "text-brand-blue"
            )}>
              Tapai
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={cn(
                  "px-4 py-2 text-sm font-bold transition-all rounded-xl hover:bg-brand-vibrant-blue/5",
                  location.pathname === link.href ? "text-brand-vibrant-blue bg-brand-vibrant-blue/5" : "text-gray-600 hover:text-brand-vibrant-blue"
                )}
              >
                {link.name}
              </Link>
            ))}
            <div className="w-px h-6 bg-gray-200 mx-4" />
            <Link
              to="/eligibility"
              className="bg-brand-vibrant-blue text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-brand-vibrant-blue/90 transition-all shadow-lg shadow-brand-vibrant-blue/20 flex items-center space-x-2"
            >
              <Sparkles size={16} />
              <span>Check Eligibility</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-brand-blue hover:bg-gray-100 rounded-xl transition-colors"
            >
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden px-4 mt-2"
          >
            <div className="glass rounded-3xl shadow-2xl p-4 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "block px-4 py-4 text-base font-bold rounded-2xl transition-colors",
                    location.pathname === link.href ? "bg-brand-vibrant-blue text-white" : "text-gray-600 hover:bg-gray-50"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/eligibility"
                onClick={() => setIsOpen(false)}
                className="block w-full text-center bg-brand-vibrant-blue text-white px-6 py-4 rounded-2xl text-base font-bold mt-4"
              >
                Check Eligibility
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
