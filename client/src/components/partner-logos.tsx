const partners = [
  { name: "MedTech Solutions", logo: "https://via.placeholder.com/120x60/e5e7eb/6b7280?text=MedTech" },
  { name: "Healthcare Innovation", logo: "https://via.placeholder.com/120x60/e5e7eb/6b7280?text=HealthInno" },
  { name: "Global Medical", logo: "https://via.placeholder.com/120x60/e5e7eb/6b7280?text=GlobalMed" },
  { name: "Premier Care", logo: "https://via.placeholder.com/120x60/e5e7eb/6b7280?text=PremierCare" },
  { name: "Advanced Systems", logo: "https://via.placeholder.com/120x60/e5e7eb/6b7280?text=AdvSystems" },
  { name: "NextGen Health", logo: "https://via.placeholder.com/120x60/e5e7eb/6b7280?text=NextGen" }
];

export default function PartnerLogos() {
  return (
    <section className="py-16 bg-gray-50 border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-4">
            Trusted by Industry Leaders
          </p>
          <h3 className="text-2xl font-semibold text-gray-900">
            Partners in Healthcare Excellence
          </h3>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="flex items-center justify-center p-4 grayscale hover:grayscale-0 transition-all duration-500 opacity-60 hover:opacity-100"
            >
              <img
                src={partner.logo}
                alt={`${partner.name} logo`}
                className="max-h-12 w-auto object-contain filter transition-all duration-300 hover:scale-110"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}