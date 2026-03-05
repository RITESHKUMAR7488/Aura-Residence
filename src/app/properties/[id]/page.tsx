import { properties } from "@/data/properties";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";

// In Next.js 15, params is a Promise
export default async function PropertyDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = await params;
  const propertyId = resolvedParams.id;
  
  // Find the property in our data array
  const property = properties.find((p) => p.id === propertyId);

  // If someone types a random ID in the URL, throw a 404
  if (!property) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Massive Cinematic Hero Image */}
      <div className="relative w-full h-[70vh] bg-obsidian">
        <Image
          src={property.image}
          alt={property.title}
          fill
          priority
          className="object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      {/* Property Details Layout */}
      <div className="max-w-7xl mx-auto px-6 -mt-32 relative z-10 flex flex-col lg:flex-row gap-16">
        
        {/* Main Content (Left Side) */}
        <div className="w-full lg:w-2/3 bg-white p-10 shadow-sm border border-gray-100">
          <div className="mb-8 border-b border-gray-100 pb-8">
            <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">{property.location}</p>
            <h1 className="font-serif text-4xl md:text-6xl text-obsidian mb-4">{property.title}</h1>
            <p className="text-2xl font-light text-gray-500">{property.specs}</p>
          </div>

          <div className="mb-12">
            <h3 className="font-serif text-2xl text-obsidian mb-4">The Property</h3>
            <p className="text-gray-600 font-light leading-relaxed text-lg">
              {property.description}
            </p>
          </div>

          <div>
            <h3 className="font-serif text-2xl text-obsidian mb-6">Key Amenities</h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {property.features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-3 text-gray-600 font-light">
                  <Check className="w-5 h-5 text-gold shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Sticky Pricing & CTA (Right Side) */}
        <div className="w-full lg:w-1/3">
          <div className="sticky top-32 bg-obsidian p-10 text-white">
            <p className="text-gray-400 font-light tracking-wide uppercase text-sm mb-2">Offered At</p>
            <p className="font-serif text-5xl text-gold mb-8">{property.price}</p>
            <Link 
              href="/contact"
              className="block text-center w-full bg-white text-obsidian px-8 py-4 text-sm font-semibold tracking-widest uppercase hover:bg-gold hover:text-white transition-colors duration-300"
            >
              Request Private Viewing
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}