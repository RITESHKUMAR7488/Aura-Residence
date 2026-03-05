"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { properties } from "@/data/properties";

const locations = ["All", "Alipore", "EM Bypass", "Rajarhat"];

export default function PropertyGallery() {
  const [filter, setFilter] = useState("All");

  const filteredProperties = properties.filter(
    (prop) => filter === "All" || prop.location === filter
  );

  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-12">
      <div className="flex flex-wrap justify-center gap-4 mb-16">
        {locations.map((loc) => (
          <button
            key={loc}
            onClick={() => setFilter(loc)}
            className={`px-6 py-2 text-sm font-medium tracking-wide transition-all duration-300 border ${
              filter === loc
                ? "border-gold bg-gold text-white"
                : "border-gray-300 text-gray-600 hover:border-obsidian hover:text-obsidian"
            }`}
          >
            {loc}
          </button>
        ))}
      </div>

      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <AnimatePresence>
          {filteredProperties.map((property) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
              key={property.id}
            >
              {/* Wraps the entire card in a Next.js Link targeting the dynamic route */}
              <Link href={`/properties/${property.id}`} className="group cursor-pointer block">
                <div className="relative w-full h-[400px] overflow-hidden bg-gray-100 mb-6">
                  <Image
                    src={property.image}
                    alt={property.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-[2000ms] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-700" />
                </div>
                
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-serif text-2xl text-obsidian mb-2 group-hover:text-gold transition-colors duration-300">
                      {property.title}
                    </h3>
                    <p className="text-gray-500 font-light text-sm tracking-wide">
                      {property.location} | {property.specs}
                    </p>
                  </div>
                  <p className="font-serif text-xl text-obsidian">{property.price}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}