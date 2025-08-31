const partners = [
  { name: "Medtronic", logo: "https://img.logo.dev/medtronic.com?token=pk_X-1ZO13OSVSbyAaH9-qjTA" },
  { name: "Abbott", logo: "https://img.logo.dev/abbott.com?token=pk_X-1ZO13OSVSbyAaH9-qjTA" },
  { name: "Boston Scientific", logo: "https://img.logo.dev/bostonscientific.com?token=pk_X-1ZO13OSVSbyAaH9-qjTA" },
  { name: "Stryker", logo: "https://img.logo.dev/stryker.com?token=pk_X-1ZO13OSVSbyAaH9-qjTA" },
  { name: "Baxter", logo: "https://img.logo.dev/baxter.com?token=pk_X-1ZO13OSVSbyAaH9-qjTA" },
  { name: "GE HealthCare", logo: "https://img.logo.dev/gehealthcare.com?token=pk_X-1ZO13OSVSbyAaH9-qjTA" }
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
              className="flex items-center justify-center p-4 transition-all duration-500 opacity-60 hover:opacity-100"
            >
              <img
                src={partner.logo}
                alt={`${partner.name} logo`}
                className="max-h-12 w-auto object-contain filter transition-all duration-300 hover:scale-110 grayscale hover:grayscale-0"
                onError={(e) => {
                  // Fallback to text-based logo if image fails to load
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const parent = target.parentElement;
                  if (parent && !parent.querySelector('.text-logo')) {
                    const textLogo = document.createElement('div');
                    textLogo.className = 'text-logo text-gray-500 font-semibold text-sm text-center px-2 py-1 border border-gray-300 rounded bg-white hover:text-teal-600 transition-colors duration-300';
                    textLogo.textContent = partner.name;
                    parent.appendChild(textLogo);
                  }
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}