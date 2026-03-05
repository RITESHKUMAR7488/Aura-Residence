import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Minimalist Header */}
        <div className="text-center mb-20">
          <h1 className="font-serif text-4xl md:text-5xl text-obsidian mb-6">Our Heritage</h1>
          <div className="w-16 h-1 bg-gold mx-auto"></div>
        </div>

        {/* Editorial Split Content */}
        <div className="flex flex-col md:flex-row gap-16 items-center">
          
          {/* Typography & Copy */}
          <div className="w-full md:w-1/2 space-y-8">
            <h2 className="font-serif text-3xl text-obsidian leading-snug">
              Redefining Luxury Real Estate in the City of Joy.
            </h2>
            <p className="text-gray-600 font-light leading-relaxed text-lg">
              Founded on the principles of exclusivity and absolute discretion, Aura Residences caters exclusively to Ultra-High-Net-Worth Individuals and NRI investors seeking legacy assets in Kolkata.
            </p>
            <p className="text-gray-600 font-light leading-relaxed text-lg">
              We do not deal in volume. We deal in masterpieces. Our curation process is ruthless, ensuring that our clientele receives only the most uncompromising architectural triumphs across Alipore, EM Bypass, and Rajarhat.
            </p>
            
            {/* Brand Quote */}
            <div className="pt-8 mt-8 border-t border-gray-200">
              <p className="font-serif text-xl text-obsidian italic">
                "Luxury is not a price point. It is an experience of absolute perfection and unyielding privacy."
              </p>
            </div>
          </div>

          {/* High-Fidelity Asset */}
          <div className="w-full md:w-1/2 relative h-[600px] overflow-hidden bg-gray-100">
            <Image
              src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2070&auto=format&fit=crop"
              alt="Aura Residences Heritage"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover hover:scale-105 transition-transform duration-[5000ms] ease-out"
            />
          </div>
          
        </div>
      </div>
    </div>
  );
}