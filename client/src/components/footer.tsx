import { MapPin, Phone, Mail, Linkedin, Twitter, Facebook } from "lucide-react";
import viveHealthLogo from "@assets/VIVE Logo-02_1756643498925.png";

const footerSections = [
  {
    title: "Solutions",
    links: [
      { name: "Healthcare Equipment", href: "#solutions" },
      { name: "Medical Devices", href: "#products" },
      { name: "Enterprise Solutions", href: "#pricing" },
      { name: "Custom Integration", href: "#about" }
    ]
  },
  {
    title: "Resources",
    links: [
      { name: "Documentation", href: "#resources" },
      { name: "Support Center", href: "#support" },
      { name: "Training Programs", href: "#training" },
      { name: "API Reference", href: "#api" }
    ]
  },
  {
    title: "Company",
    links: [
      { name: "About Us", href: "#about" },
      { name: "Careers", href: "#careers" },
      { name: "Press Kit", href: "#press" },
      { name: "Contact", href: "#contact" }
    ]
  }
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white" id="contact" data-testid="footer">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* Company Info */}
            <div>
              <div className="mb-8">
                <img 
                  src={viveHealthLogo} 
                  alt="Vive Health" 
                  className="h-12 w-auto brightness-0 invert"
                  data-testid="footer-vive-health-logo"
                />
              </div>
              <h3 className="text-2xl font-bold mb-4">
                Transforming Healthcare Delivery
              </h3>
              <p className="text-gray-300 text-lg leading-relaxed mb-8 max-w-lg">
                Empowering healthcare providers with premium medical equipment solutions 
                that enhance patient care and operational excellence.
              </p>
              
              {/* Contact Info */}
              <div className="space-y-4">
                <div className="flex items-center text-gray-300">
                  <MapPin className="w-5 h-5 mr-3 text-teal-400" />
                  <span>123 Healthcare Blvd, Medical District, NY 10001</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <Phone className="w-5 h-5 mr-3 text-teal-400" />
                  <span>1-800-VIVE-DME (1-800-848-3363)</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <Mail className="w-5 h-5 mr-3 text-teal-400" />
                  <span>partners@vivehealth.com</span>
                </div>
              </div>
            </div>
            
            {/* Links Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {footerSections.map((section, index) => (
                <div key={index}>
                  <h4 className="font-semibold text-lg mb-6">{section.title}</h4>
                  <ul className="space-y-4">
                    {section.links.map((link, linkIndex) => (
                      <li key={linkIndex}>
                        <a 
                          href={link.href} 
                          className="text-gray-300 hover:text-white transition-colors duration-300 hover:underline"
                        >
                          {link.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Bottom Footer */}
        <div className="border-t border-gray-800 py-8">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-6 lg:space-y-0">
            {/* Copyright */}
            <div className="text-center lg:text-left">
              <p className="text-gray-400 text-sm">
                © 2024 Vive Health. All rights reserved.
              </p>
              <p className="text-gray-500 text-xs mt-1">
                Trusted by 10,000+ healthcare providers worldwide
              </p>
            </div>
            
            {/* Legal Links */}
            <div className="flex flex-wrap justify-center lg:justify-end items-center space-x-8 text-sm">
              <a href="#privacy" className="text-gray-400 hover:text-white transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#terms" className="text-gray-400 hover:text-white transition-colors duration-300">
                Terms of Service
              </a>
              <a href="#accessibility" className="text-gray-400 hover:text-white transition-colors duration-300">
                Accessibility
              </a>
              
              {/* Social Links */}
              <div className="flex items-center space-x-4 ml-8">
                <a 
                  href="#linkedin" 
                  className="text-gray-400 hover:text-teal-400 transition-colors duration-300"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a 
                  href="#twitter" 
                  className="text-gray-400 hover:text-teal-400 transition-colors duration-300"
                  aria-label="Twitter"
                >
                  <Twitter className="w-5 h-5" />
                </a>
                <a 
                  href="#facebook" 
                  className="text-gray-400 hover:text-teal-400 transition-colors duration-300"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
