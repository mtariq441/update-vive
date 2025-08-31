import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, ArrowRight } from "lucide-react";
import viveHealthLogo from "@assets/VIVE Logo-02_1756643498925.png";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-100' 
        : 'bg-white/80 backdrop-blur-sm'
    }`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Premium Logo */}
          <div className="flex-shrink-0 flex items-center group" data-testid="logo-container">
            <div className="relative">
              <img 
                src={viveHealthLogo} 
                alt="Vive Health" 
                className="h-12 w-auto transition-transform duration-300 group-hover:scale-105"
                data-testid="vive-health-logo"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-lg blur opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
            </div>
          </div>
          
          {/* Premium Navigation */}
          <nav className="hidden lg:flex items-center space-x-12" data-testid="desktop-navigation">
            <a href="#solutions" className="relative group text-gray-700 hover:text-gray-900 font-medium text-sm tracking-wide transition-all duration-300">
              Solutions
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#products" className="relative group text-gray-700 hover:text-gray-900 font-medium text-sm tracking-wide transition-all duration-300">
              Products
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#resources" className="relative group text-gray-700 hover:text-gray-900 font-medium text-sm tracking-wide transition-all duration-300">
              Resources
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#pricing" className="relative group text-gray-700 hover:text-gray-900 font-medium text-sm tracking-wide transition-all duration-300">
              Pricing
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#about" className="relative group text-gray-700 hover:text-gray-900 font-medium text-sm tracking-wide transition-all duration-300">
              About
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-300 group-hover:w-full"></span>
            </a>
          </nav>
          
          {/* Premium CTA */}
          <div className="flex items-center space-x-4">
            <Button 
              variant="ghost" 
              className="hidden md:flex text-gray-700 hover:text-gray-900 font-medium text-sm tracking-wide transition-all duration-300"
            >
              Sign In
            </Button>
            <Button 
              className="group bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0 px-6 py-3 rounded-full font-medium text-sm tracking-wide transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Get Started
              <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
            
            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden" data-testid="button-mobile-menu">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] border-0 bg-white/95 backdrop-blur-md" data-testid="mobile-menu">
                <nav className="flex flex-col space-y-8 mt-12">
                  <a href="#solutions" className="text-gray-700 hover:text-gray-900 font-medium text-lg py-2 transition-colors duration-300">
                    Solutions
                  </a>
                  <a href="#products" className="text-gray-700 hover:text-gray-900 font-medium text-lg py-2 transition-colors duration-300">
                    Products
                  </a>
                  <a href="#resources" className="text-gray-700 hover:text-gray-900 font-medium text-lg py-2 transition-colors duration-300">
                    Resources
                  </a>
                  <a href="#pricing" className="text-gray-700 hover:text-gray-900 font-medium text-lg py-2 transition-colors duration-300">
                    Pricing
                  </a>
                  <a href="#about" className="text-gray-700 hover:text-gray-900 font-medium text-lg py-2 transition-colors duration-300">
                    About
                  </a>
                  <div className="pt-6 border-t border-gray-100">
                    <Button variant="ghost" className="w-full justify-start text-gray-700 font-medium text-lg mb-4">
                      Sign In
                    </Button>
                    <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0 py-3 rounded-full font-medium">
                      Get Started
                    </Button>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
