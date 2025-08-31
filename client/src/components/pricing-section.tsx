import { Button } from "@/components/ui/button";
import { Check, ArrowRight, Star } from "lucide-react";

const pricingTiers = [
  {
    name: "Starter",
    price: 299,
    period: "month",
    description: "Perfect for small practices and clinics",
    features: [
      "Up to 100 orders per month",
      "Basic inventory management",
      "Email support",
      "Standard shipping",
      "Basic reporting"
    ],
    highlighted: false,
    cta: "Start Free Trial"
  },
  {
    name: "Professional",
    price: 799,
    period: "month",
    description: "Ideal for growing healthcare organizations",
    features: [
      "Up to 1,000 orders per month",
      "Advanced inventory management",
      "Priority phone & email support",
      "Express shipping included",
      "Advanced analytics & reporting",
      "Custom integrations",
      "Dedicated account manager"
    ],
    highlighted: true,
    cta: "Get Started",
    badge: "Most Popular"
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "Tailored solutions for large healthcare systems",
    features: [
      "Unlimited orders",
      "Full platform customization",
      "24/7 premium support",
      "White-glove onboarding",
      "Custom reporting & analytics",
      "API access & integrations",
      "Dedicated customer success team",
      "SLA guarantees"
    ],
    highlighted: false,
    cta: "Contact Sales"
  }
];

export default function PricingSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white" id="pricing">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Choose Your Perfect Plan
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Flexible pricing designed to scale with your healthcare organization, 
            from small practices to large hospital systems.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-6">
          {pricingTiers.map((tier, index) => (
            <div
              key={index}
              className={`relative rounded-3xl p-8 transition-all duration-500 transform hover:-translate-y-2 ${
                tier.highlighted
                  ? 'bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-2xl scale-105 lg:scale-110 border-0'
                  : 'bg-white text-gray-900 shadow-lg hover:shadow-2xl border border-gray-200'
              }`}
            >
              {/* Popular Badge */}
              {tier.badge && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-6 py-2 rounded-full text-sm font-semibold flex items-center">
                    <Star className="w-4 h-4 mr-1 fill-current" />
                    {tier.badge}
                  </div>
                </div>
              )}
              
              {/* Header */}
              <div className="text-center mb-8">
                <h3 className={`text-2xl font-bold mb-2 ${tier.highlighted ? 'text-white' : 'text-gray-900'}`}>
                  {tier.name}
                </h3>
                <p className={`text-sm mb-6 ${tier.highlighted ? 'text-blue-100' : 'text-gray-600'}`}>
                  {tier.description}
                </p>
                
                {/* Price */}
                <div className="flex items-center justify-center mb-2">
                  {typeof tier.price === 'number' ? (
                    <>
                      <span className={`text-sm font-medium ${tier.highlighted ? 'text-blue-100' : 'text-gray-600'}`}>
                        $
                      </span>
                      <span className={`text-5xl font-bold ${tier.highlighted ? 'text-white' : 'text-gray-900'}`}>
                        {tier.price}
                      </span>
                      <span className={`text-sm font-medium ml-1 ${tier.highlighted ? 'text-blue-100' : 'text-gray-600'}`}>
                        /{tier.period}
                      </span>
                    </>
                  ) : (
                    <span className={`text-5xl font-bold ${tier.highlighted ? 'text-white' : 'text-gray-900'}`}>
                      {tier.price}
                    </span>
                  )}
                </div>
              </div>
              
              {/* Features */}
              <ul className="space-y-4 mb-8">
                {tier.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <Check className={`w-5 h-5 mr-3 mt-0.5 flex-shrink-0 ${
                      tier.highlighted ? 'text-blue-200' : 'text-green-500'
                    }`} />
                    <span className={`text-sm ${tier.highlighted ? 'text-blue-50' : 'text-gray-600'}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
              
              {/* CTA Button */}
              <Button
                className={`w-full py-4 text-lg font-semibold rounded-xl transition-all duration-300 group ${
                  tier.highlighted
                    ? 'bg-white text-blue-600 hover:bg-gray-50 hover:text-blue-700 shadow-lg hover:shadow-xl'
                    : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transform hover:-translate-y-0.5'
                }`}
              >
                {tier.cta}
                <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
            </div>
          ))}
        </div>
        
        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-gray-600 mb-6">
            All plans include a 30-day money-back guarantee and free migration assistance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="outline" className="px-8 py-3 text-lg border-2 border-gray-300 hover:border-gray-400">
              View Feature Comparison
            </Button>
            <Button className="px-8 py-3 text-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
              Schedule a Demo
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}