"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-background/90 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link href="/" onClick={closeMenu} className="font-serif text-2xl tracking-wider font-semibold text-obsidian z-50">
          AURA<span className="text-gold">.</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex space-x-8 text-sm font-medium tracking-wide">
          <Link href="/" className="hover:text-gold transition-colors duration-300">HOME</Link>
          <Link href="/properties" className="hover:text-gold transition-colors duration-300">PORTFOLIO</Link>
          <Link href="/about" className="hover:text-gold transition-colors duration-300">OUR HERITAGE</Link>
          <Link href="/contact" className="hover:text-gold transition-colors duration-300">PRIVATE VIEWING</Link>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button 
          className="md:hidden z-50 text-obsidian p-2"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="absolute top-0 left-0 w-full h-screen bg-background flex flex-col items-center justify-center space-y-8 md:hidden"
          >
            <Link href="/" onClick={closeMenu} className="font-serif text-2xl text-obsidian hover:text-gold transition-colors duration-300">HOME</Link>
            <Link href="/properties" onClick={closeMenu} className="font-serif text-2xl text-obsidian hover:text-gold transition-colors duration-300">PORTFOLIO</Link>
            <Link href="/about" onClick={closeMenu} className="font-serif text-2xl text-obsidian hover:text-gold transition-colors duration-300">OUR HERITAGE</Link>
            <Link href="/contact" onClick={closeMenu} className="font-serif text-2xl text-obsidian hover:text-gold transition-colors duration-300">PRIVATE VIEWING</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}