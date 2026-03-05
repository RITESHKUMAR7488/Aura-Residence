import HeroSection from "@/components/HeroSection";

export default function Home() {
  return (
    <div className="flex flex-col w-full min-h-screen">
      <HeroSection />
      
      {/* Brand Introduction Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto text-center">
        <h2 className="font-serif text-4xl text-obsidian mb-6">The Standard of Elegance</h2>
        <div className="w-16 h-1 bg-gold mx-auto mb-10"></div>
        <p className="text-gray-600 max-w-3xl mx-auto text-lg leading-relaxed font-light">
          Aura Residences represents the pinnacle of luxury real estate in Kolkata. We bypass the ordinary to bring you properties that serve as both private sanctuaries and legacy investments. From sky villas overlooking the wetlands to heritage estates in Alipore, our curation is uncompromising.
        </p>
      </section>
    </div>
  );
}