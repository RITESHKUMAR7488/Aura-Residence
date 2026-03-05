import PropertyGallery from "@/components/PropertyGallery";

export default function PropertiesPage() {
  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      {/* Page Header */}
      <header className="text-center px-6 max-w-4xl mx-auto mb-16">
        <h1 className="font-serif text-4xl md:text-5xl text-obsidian mb-6">
          The Portfolio
        </h1>
        <div className="w-16 h-1 bg-gold mx-auto mb-8"></div>
        <p className="text-gray-600 text-lg font-light leading-relaxed">
          An uncompromising curation of Kolkata's most distinguished addresses. 
          Explore our exclusive listings across Alipore, EM Bypass, and Rajarhat.
        </p>
      </header>

      {/* Interactive Gallery */}
      <PropertyGallery />
    </div>
  );
}