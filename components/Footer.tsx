import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Heart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    programs: [
      "Mini Ballers (Ages 6-9)",
      "Junior Development (Ages 10-14)",
      "Elite Academy (Ages 15-18)",
      "Performance Training",
      "Skills Clinic",
      "Summer Camp"
    ],
    academy: [
      "About Us",
      "Our Coaches",
      "Facilities",
      "Success Stories",
      "Alumni Network",
      "Community Impact"
    ],
    resources: [
      "Training Schedule",
      "Parent Resources",
      "Player Development",
      "Scholarship Information",
      "News & Updates",
      "Photo Gallery"
    ]
  };

  return (
    <footer className="bg-card border-t border-border">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-4 gap-12">
          {/* Academy Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
               <Link href="/" className="flex items-center space-x-2">
                  <Image src="/logo.png" alt="D3 Logo" width={50} height={50} className="w-16 h-16" />
              </Link>
            </div>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Empowering young athletes in Sierra Leone through basketball excellence, 
              academic achievement, and character development since 2016.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-sm">
                <MapPin className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground">123 Basketball Ave, Freetown, SL</span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <Phone className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground">+232 76 123 456</span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <Mail className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground">info@d3academys.sl</span>
              </div>
            </div>
          </div>

          {/* Programs */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6">Programs</h3>
            <ul className="space-y-3">
              {footerLinks.programs.map((link, index) => (
                <li key={index}>
                  <a 
                    href="#programs" 
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Academy */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6">Academy</h3>
            <ul className="space-y-3">
              {footerLinks.academy.map((link, index) => (
                <li key={index}>
                  <a 
                    href="#about" 
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6">Resources</h3>
            <ul className="space-y-3">
              {footerLinks.resources.map((link, index) => (
                <li key={index}>
                  <a 
                    href="#news" 
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Subscription */}
        <div className="mt-16 pt-12 border-t border-border">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="font-heading font-bold text-2xl mb-4">Stay Connected</h3>
              <p className="text-muted-foreground">
                Subscribe to our newsletter for the latest updates, success stories, and training tips.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <input 
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
              <Button className="hero-gradient text-white hover:opacity-90 transition-opacity px-6">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        {/* Social Media */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <h4 className="font-semibold mb-4">Follow Our Journey</h4>
              <div className="flex space-x-4">
                <Button 
                  variant="outline" 
                  size="sm"
                  className="w-10 h-10 p-0 bg-blue-500 border-blue-500 text-white hover:bg-blue-600"
                >
                  f
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  className="w-10 h-10 p-0 bg-pink-500 border-pink-500 text-white hover:bg-pink-600"
                >
                  📷
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  className="w-10 h-10 p-0 bg-blue-400 border-blue-400 text-white hover:bg-blue-500"
                >
                  🐦
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  className="w-10 h-10 p-0 bg-red-500 border-red-500 text-white hover:bg-red-600"
                >
                  ▶️
                </Button>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                className="hero-gradient text-white hover:opacity-90 transition-opacity"
                size="lg"
              >
                Register Now
              </Button>
              <Button 
                variant="outline"
                size="lg"
                className="border-primary text-primary hover:bg-primary hover:text-white"
              >
                Schedule Visit
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border bg-muted/30">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <span>© {currentYear} D3 Academy Academy. All rights reserved.</span>
            </div>
            
            <div className="flex items-center space-x-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-primary transition-colors">Code of Conduct</a>
            </div>

            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <span>Made with</span>
              <Heart className="h-4 w-4 text-red-500 fill-red-500" />
              <span>in Sierra Leone</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;