"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  IconSun,
  IconMoon,
  IconMenu,
  IconX,
  IconArrowRight,
  IconWhatsapp,
} from "@/components/ui/Icons";
import { Button } from "@/components/ui/button";

export default function Navbar({ isDarkMode, setIsDarkMode }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("top");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const navLinks = [
    { label: "Accueil", href: "#top", id: "top" },
    { label: "Projets", href: "#work", id: "work" },
    { label: "Services", href: "#services", id: "services" },
    { label: "Méthode", href: "#process", id: "process" },
    { label: "Simulateur", href: "#estimator", id: "estimator" },
    { label: "FAQ", href: "#faq", id: "faq" },
    { label: "Contact", href: "#contact", id: "contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // 1. Scroll elevation
      setIsScrolled(window.scrollY > 20);

      // 2. Reading progress bar
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      if (windowHeight > 0) {
        setScrollProgress((totalScroll / windowHeight) * 100);
      }

      // 3. Active Section Detection
      const sections = ["top", "work", "services", "process", "estimator", "faq", "contact"];
      const scrollPosition = window.scrollY + 220;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 z-50 origin-left"
        style={{ transform: `scaleX(${scrollProgress / 100})`, transformOrigin: "left" }}
      />

      {/* Floating Island Navbar */}
      <header className="fixed top-0 left-0 right-0 z-40 flex justify-center px-4 pt-3 sm:pt-4 pointer-events-none">
        <nav
          className={`pointer-events-auto w-full max-w-5xl rounded-full px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between transition-colors duration-300 focus-visible:outline-none ${
            isScrolled
              ? "glass-pill shadow-md border border-stone-200/90 dark:border-amber-500/20"
              : "bg-white/70 backdrop-blur-md border border-stone-200/70 dark:border-amber-500/10"
          }`}
        >
          {/* Logo Brand */}
          <a
            href="#top"
            className="flex items-center gap-2.5 group cursor-pointer"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 via-amber-400 to-amber-600 text-stone-950 font-black text-sm shadow-sm motion-safe:group-hover:scale-105 motion-safe:transition-transform">
              JG
            </span>
            <div className="flex flex-col">
              <span className="font-extrabold text-sm sm:text-base tracking-tight text-stone-900 dark:text-stone-100 leading-tight">
                Johnny Gold<span className="text-amber-500">.</span>
              </span>
              <span className="text-[10px] font-semibold text-stone-500 dark:text-stone-400 -mt-0.5">
                Ingénieur Logiciel &amp; Mobile
              </span>
            </div>
          </a>

          {/* Desktop Nav Items */}
          <ul className="hidden lg:flex items-center gap-0.5 bg-stone-100/80 dark:bg-stone-900/80 p-1 rounded-full border border-stone-200/70 dark:border-stone-800/70 backdrop-blur-md">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-amber-500 ${
                      isActive
                        ? "text-amber-700 dark:text-amber-300 font-bold"
                        : "text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100"
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeNavTab"
                        className="absolute inset-0 rounded-full bg-white dark:bg-stone-800/90 shadow-xs border border-stone-200/50 dark:border-amber-500/20"
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Actions: Theme Toggle & Primary CTA using shadcn/ui Button */}
          <div className="flex items-center gap-2">
            {/* Theme Toggle Button */}
            <Button
              variant="outline"
              size="icon"
              onClick={() => setIsDarkMode(!isDarkMode)}
              aria-label="Basculer le thème"
              className="rounded-full h-9 w-9 bg-white/80 dark:bg-stone-850/80 border-stone-200/80 dark:border-stone-700/80"
            >
              {isDarkMode ? (
                <IconSun className="w-4 h-4 text-amber-400" />
              ) : (
                <IconMoon className="w-4 h-4 text-stone-700" />
              )}
            </Button>

            {/* CTA Devis Button */}
            <a href="#estimator" className="hidden sm:inline-flex">
              <Button size="sm" variant="default" className="text-xs font-bold shadow-xs">
                <span>Demander un devis</span>
                <IconArrowRight className="w-3.5 h-3.5" />
              </Button>
            </a>

            {/* Mobile Hamburger Toggle */}
            <Button
              variant="outline"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden rounded-full h-9 w-9 bg-white/80 dark:bg-stone-850/80 border-stone-200/80 dark:border-stone-700/80"
              aria-label="Ouvrir le menu"
            >
              {isMobileMenuOpen ? (
                <IconX className="w-5 h-5" />
              ) : (
                <IconMenu className="w-5 h-5" />
              )}
            </Button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative w-4/5 max-w-sm h-full bg-stone-50 dark:bg-stone-900 border-l border-stone-200 dark:border-stone-800 p-6 flex flex-col justify-between shadow-2xl z-10"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-stone-200 dark:border-stone-800">
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 text-stone-950 font-bold text-xs">
                      JG
                    </span>
                    <span className="font-bold text-stone-900 dark:text-stone-100 text-sm">
                      Johnny Gold Soft
                    </span>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="h-8 w-8 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200"
                  >
                    <IconX className="w-5 h-5" />
                  </Button>
                </div>

                {/* Nav Links */}
                <ul className="mt-6 space-y-2">
                  {navLinks.map((link, idx) => (
                    <motion.li
                      key={link.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.04 }}
                    >
                      <a
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`flex items-center justify-between px-4 py-2.5 rounded-xl font-semibold text-sm transition-colors ${
                          activeSection === link.id
                            ? "bg-amber-500/10 text-amber-700 dark:text-amber-300 font-bold"
                            : "text-stone-700 hover:bg-stone-100 dark:text-stone-300 dark:hover:bg-stone-800/60"
                        }`}
                      >
                        <span>{link.label}</span>
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Drawer Footer Actions */}
              <div className="pt-6 border-t border-stone-200 dark:border-stone-800 space-y-3">
                <a
                  href="https://wa.me/22893892742?text=Bonjour%20Jean-Claude%2C%20je%20souhaite%20%C3%A9changer%20avec%20vous."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold gap-2">
                    <IconWhatsapp className="w-4 h-4" />
                    <span>WhatsApp direct</span>
                  </Button>
                </a>

                <a
                  href="#estimator"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block"
                >
                  <Button variant="default" className="w-full font-bold">
                    <span>Estimer mon projet</span>
                    <IconArrowRight className="w-4 h-4" />
                  </Button>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
