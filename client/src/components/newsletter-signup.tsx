import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, CheckCircle, Mail } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const { toast } = useToast();

  const handleSubscribe = async () => {
    if (!email || !email.includes("@")) {
      toast({
        title: "Invalid Email",
        description: "Please enter a valid email address.",
        variant: "destructive",
      });
      return;
    }

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        setIsSubscribed(true);
        toast({
          title: "Welcome aboard!",
          description: "You've successfully subscribed to our newsletter.",
        });
        setEmail("");
      } else {
        throw new Error("Failed to subscribe");
      }
    } catch (error) {
      toast({
        title: "Subscription Failed",
        description: "Please try again or contact support.",
        variant: "destructive",
      });
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-blue-600 via-purple-600 to-blue-700 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1),transparent_50%),radial-gradient(circle_at_70%_80%,rgba(255,255,255,0.1),transparent_50%)]"></div>
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-white/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
      
      <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
        {!isSubscribed ? (
          <>
            {/* Icon */}
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/10 backdrop-blur-sm mb-8">
              <Mail className="w-10 h-10 text-white" />
            </div>
            
            {/* Content */}
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Stay Ahead in Healthcare Innovation
            </h2>
            <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto leading-relaxed">
              Get exclusive insights, product updates, and industry trends delivered directly to your inbox. 
              Join 50,000+ healthcare professionals who trust our expertise.
            </p>
            
            {/* Newsletter Form */}
            <div className="max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <Input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-6 py-4 text-lg bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-blue-200 focus:border-white/40 focus:ring-white/20 rounded-xl"
                    onKeyPress={(e) => e.key === 'Enter' && handleSubscribe()}
                  />
                </div>
                <Button
                  onClick={handleSubscribe}
                  className="group bg-white text-blue-600 hover:bg-gray-50 hover:text-blue-700 px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
                >
                  Subscribe
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
              </div>
              
              {/* Trust Indicators */}
              <div className="flex items-center justify-center mt-6 text-blue-200 text-sm">
                <CheckCircle className="w-4 h-4 mr-2" />
                <span>No spam, unsubscribe anytime</span>
              </div>
            </div>
          </>
        ) : (
          /* Success State */
          <div className="py-12">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-500/20 backdrop-blur-sm mb-8">
              <CheckCircle className="w-10 h-10 text-green-300" />
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Welcome to Our Community!
            </h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Thank you for subscribing! You'll receive our latest insights and updates soon.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}