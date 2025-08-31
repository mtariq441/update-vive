import { Shield, Clock, Award, Users, Zap, Headphones } from "lucide-react";

const differentiators = [
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Bank-grade encryption and HIPAA-compliant infrastructure protecting your sensitive healthcare data.",
    gradient: "from-blue-500 to-cyan-500"
  },
  {
    icon: Clock,
    title: "24/7 Availability",
    description: "Round-the-clock support and 99.9% uptime guarantee ensuring your operations never stop.",
    gradient: "from-purple-500 to-pink-500"
  },
  {
    icon: Award,
    title: "Quality Assured",
    description: "ISO-certified products with rigorous testing and quality control standards.",
    gradient: "from-emerald-500 to-teal-500"
  },
  {
    icon: Users,
    title: "Expert Team",
    description: "Dedicated healthcare specialists providing personalized consultation and guidance.",
    gradient: "from-orange-500 to-red-500"
  },
  {
    icon: Zap,
    title: "Fast Delivery",
    description: "Same-day shipping available with expedited logistics for urgent medical needs.",
    gradient: "from-violet-500 to-purple-500"
  },
  {
    icon: Headphones,
    title: "Premium Support",
    description: "White-glove customer service with dedicated account managers for enterprise clients.",
    gradient: "from-rose-500 to-pink-500"
  }
];

export default function DifferentiatorCards() {
  return (
    <section className="py-20 bg-gray-50" id="solutions">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Why Healthcare Leaders Choose Us
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover the premium advantages that set us apart in the healthcare technology landscape, 
            delivering unmatched value to your organization.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {differentiators.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <div
                key={index}
                className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100"
              >
                {/* Background Gradient on Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-white rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Icon */}
                <div className="relative z-10 mb-6">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${item.gradient} shadow-lg transform transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                </div>
                
                {/* Content */}
                <div className="relative z-10">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-gray-800 transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                    {item.description}
                  </p>
                </div>
                
                {/* Hover Accent */}
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${item.gradient} rounded-b-2xl transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`}></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}