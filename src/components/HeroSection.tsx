"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative w-full h-[90vh] overflow-hidden bg-obsidian flex items-center justify-center">
      {/* Background Image with Slow Zoom */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop"
          alt="Alipore Glasshouse Interior"
          fill
          priority
          className="object-cover opacity-60 scale-105 hover:scale-100 transition-transform duration-[10000ms] ease-out"
        />
      </div>
      
      {/* Animated Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-20">
        <motion.h1 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="font-serif text-5xl md:text-7xl text-white mb-6 leading-tight drop-shadow-lg"
        >
          Curated Living in <br/> Kolkata's Finest Pin Codes
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-gray-200 text-lg md:text-xl font-light mb-10 max-w-2xl mx-auto"
        >
          Discover architectural masterpieces in Alipore, EM Bypass, and Rajarhat. Exclusively for those who demand the extraordinary.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <Link 
            href="/properties" 
            className="inline-block bg-gold text-white px-8 py-4 text-sm font-semibold tracking-widest uppercase hover:bg-white hover:text-obsidian transition-colors duration-500"
          >
            Explore the Portfolio
          </Link>
        </motion.div>
      </div>
    </section>
  );
}