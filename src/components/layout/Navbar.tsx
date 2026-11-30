import React, { useState, useEffect } from "react";
import { OfficialLogo } from "../brand/OfficialLogo";
import { Menu, X } from "lucide-react";

interface NavbarProps {
  onOpenVisitingCard?: () => void;
  onOpenDemoModal: (programName?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenDemoModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#hero" },
    { name: "About", href: "#about" },
    { name: "Classes", href: "#classes" },
    { name: "Studio", href: "#studio" },
    { name: "Faculty", href: "#faculty" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#FAF8F5]/95 backdrop-blur-md shadow-[0_1px_8px_rgba(0,0,0,0.04)] border-b border-[#EAE4D9] py-3.5"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Official Subtle Brand Logo */}
          <a
            href="#hero"
            className="flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B39040]"
            aria-label="Music Prowess Home"
          >
            <OfficialLogo
              size="md"
              variant="emblem"
              theme={isScrolled ? "light" : "dark"}
              priority
              showTagline={false}
              hideText={true}
            />
          </a>

          {/* Minimal Desktop Navigation */}
          <nav
            className="hidden md:flex items-center space-x-8"
            aria-label="Primary Navigation"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-xs uppercase tracking-[0.14em] font-medium transition-colors ${
                  isScrolled
                    ? "text-[#505663] hover:text-[#141518]"
                    : "text-[#E0E3EB] hover:text-white"
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Side: Single Compact CTA */}
          <div className="hidden sm:flex items-center">
            <button
              onClick={() => onOpenDemoModal()}
              className={`px-5 py-2 rounded-xl text-xs font-semibold tracking-wider transition-all cursor-pointer shadow-2xs ${
                isScrolled
                  ? "text-white bg-[#141518] hover:bg-[#2A2C33]"
                  : "text-[#141518] bg-white hover:bg-[#EAE4D9]"
              }`}
            >
              Book a Demo
            </button>
          </div>

          {/* Mobile Menu Toggle: Logo | Menu */}
          <div className="flex items-center gap-3 sm:hidden">
            <button
              onClick={() => onOpenDemoModal()}
              className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold ${
                isScrolled ? "text-white bg-[#141518]" : "text-[#141518] bg-white"
              }`}
            >
              Book Demo
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg transition-colors ${
                isScrolled
                  ? "text-[#141518] hover:bg-[#EAE4D9]/50"
                  : "text-white hover:bg-white/10"
              }`}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Clean Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FAF8F5] border-b border-[#EAE4D9] px-4 py-6 shadow-lg transition-all animate-fadeIn">
          <nav className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium uppercase tracking-[0.14em] text-[#141518] hover:text-[#B39040] py-1 border-b border-[#EAE4D9]/60"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenDemoModal();
                }}
                className="w-full py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider text-white bg-[#141518] text-center"
              >
                Book a Demo Class
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
