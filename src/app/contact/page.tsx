"use client";

import { useForm, ValidationError } from "@formspree/react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Phone, Mail, CheckCircle2, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";

export default function ContactPage() {
  // Replace this string with your actual Formspree ID
  const [state, handleSubmit] = useForm("YOUR_FORM_ID_HERE");
  const [isAnimating, setIsAnimating] = useState(false);

  // Trigger error shake animation
  useEffect(() => {
    if (state.errors) {
      setIsAnimating(true);
      const timer = setTimeout(() => setIsAnimating(false), 500);
      return () => clearTimeout(timer);
    }
  }, [state.errors]);

  return (
    <div className="min-h-screen bg-background pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-20">
          <h1 className="font-serif text-4xl md:text-5xl text-obsidian mb-6">Private Viewing</h1>
          <div className="w-16 h-1 bg-gold mx-auto mb-6"></div>
          <p className="text-gray-600 font-light max-w-2xl mx-auto text-lg">
            Schedule a confidential consultation with our directors. 
            Discretion and excellence are guaranteed.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-16 justify-between max-w-5xl mx-auto">
          
          {/* Contact Information Side */}
          <div className="w-full lg:w-1/3 space-y-10">
            <div>
              <h3 className="font-serif text-2xl text-obsidian mb-6">The Office</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4 text-gray-600">
                  <MapPin className="w-6 h-6 text-gold shrink-0 mt-1" strokeWidth={1.5} />
                  <p className="font-light leading-relaxed">
                    Aura Penthouse, 45th Floor<br />
                    The 42, Chowringhee<br />
                    Kolkata, West Bengal 700071
                  </p>
                </div>
                <div className="flex items-center gap-4 text-gray-600">
                  <Phone className="w-6 h-6 text-gold shrink-0" strokeWidth={1.5} />
                  <p className="font-light tracking-wide">+91 98300 XXXXX</p>
                </div>
                <div className="flex items-center gap-4 text-gray-600">
                  <Mail className="w-6 h-6 text-gold shrink-0" strokeWidth={1.5} />
                  <p className="font-light tracking-wide">directors@auraresidences.in</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="w-full lg:w-[55%]">
            <AnimatePresence mode="wait">
              {state.succeeded ? (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white p-10 border border-gray-100 flex flex-col items-center justify-center text-center h-full min-h-[400px]"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
                  >
                    <CheckCircle2 className="w-20 h-20 text-gold mb-6" strokeWidth={1} />
                  </motion.div>
                  <h3 className="font-serif text-3xl text-obsidian mb-4">Request Received</h3>
                  <p className="text-gray-600 font-light">
                    Our director of sales will contact you shortly to arrange your private viewing.
                  </p>
                </motion.div>
              ) : (
                <motion.form 
                  key="form"
                  onSubmit={handleSubmit}
                  animate={isAnimating ? { x: [-10, 10, -10, 10, 0] } : {}}
                  transition={{ duration: 0.4 }}
                  className="bg-white p-10 border border-gray-100 space-y-6 shadow-sm"
                >
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm tracking-widest text-obsidian uppercase font-medium">Full Name</label>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      required
                      className="w-full bg-background border border-gray-200 px-4 py-3 text-obsidian focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all duration-300"
                    />
                    <ValidationError prefix="Name" field="name" errors={state.errors} className="text-red-500 text-sm mt-1" />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm tracking-widest text-obsidian uppercase font-medium">Email Address</label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      required
                      className="w-full bg-background border border-gray-200 px-4 py-3 text-obsidian focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all duration-300"
                    />
                    <ValidationError prefix="Email" field="email" errors={state.errors} className="text-red-500 text-sm mt-1" />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="property" className="text-sm tracking-widest text-obsidian uppercase font-medium">Property of Interest</label>
                    <select
                      id="property"
                      name="property"
                      className="w-full bg-background border border-gray-200 px-4 py-3 text-obsidian focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all duration-300 appearance-none"
                    >
                      <option value="general">General Inquiry</option>
                      <option value="glasshouse">The Glasshouse Estate (Alipore)</option>
                      <option value="botanica">Botanica Sky Villas (EM Bypass)</option>
                      <option value="heritage">Heritage Mansion (Alipore)</option>
                      <option value="wetlands">Wetlands Penthouse (Rajarhat)</option>
                    </select>
                  </div>

                  <motion.button
                    type="submit"
                    disabled={state.submitting}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-obsidian text-white px-8 py-4 text-sm font-semibold tracking-widest uppercase hover:bg-gold transition-colors duration-300 disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center h-14 mt-4"
                  >
                    {state.submitting ? (
                      <Loader2 className="w-5 h-5 animate-spin text-white" />
                    ) : (
                      "Submit Request"
                    )}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  );
}