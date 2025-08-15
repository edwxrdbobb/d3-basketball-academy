import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Award, Users, Target } from "lucide-react";
import Link from "next/link";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden light-gradient dark:dark-gradient">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-96 h-96 bg-primary/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/20 rounded-full blur-3xl"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center pt-20">
        <div className="max-w-6xl mx-auto animate-fade-in">
          {/* Badge */}
          <div className="inline-flex items-center px-6 py-3 rounded-full glassmorphism border border-primary/20 mb-8">
            <Award className="w-5 h-5 text-secondary mr-2" />
            <span className="text-primary font-semibold">Sierra Leone's Premier Basketball Academy</span>
          </div>
          
          {/* Main Heading */}
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-heading font-black mb-8 leading-tight">
            ULTIMATE
            <span className="block text-primary">BASKETBALL</span>
            <span className="block text-secondary">EXPERIENCE</span>
          </h1>
          
          {/* Subheading */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-4xl mx-auto leading-relaxed font-medium">
            Discover the ultimate platform for developing basketball excellence. 
            Our cutting-edge academy is meticulously designed to elevate your skills 
            and unlock your potential in <span className="text-secondary font-semibold">Freetown, Sierra Leone</span>.
          </p>
          
          {/* Call-to-Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <Link href="/login">
              <Button 
                size="lg"
                className="hero-gradient text-primary-foreground hover:opacity-90 transition-all duration-300 glow-effect group px-10 py-6 text-xl font-bold rounded-2xl"
              >
                  Get Started
                  <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            
            <Link href="/auth">
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 px-10 py-6 text-xl font-bold rounded-2xl glassmorphism"
              >
                <Play className="mr-3 h-6 w-6" />
                See Demo Videos
              </Button>
            </Link>
          </div>
          
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="glassmorphism rounded-2xl p-8 border border-primary/20">
              <div className="flex items-center justify-center mb-4">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">200+</div>
              <div className="text-muted-foreground font-medium">Active Players</div>
            </div>
            <div className="glassmorphism rounded-2xl p-8 border border-secondary/20">
              <div className="flex items-center justify-center mb-4">
                <Award className="h-8 w-8 text-secondary" />
              </div>
              <div className="text-4xl md:text-5xl font-bold text-secondary mb-2">15+</div>
              <div className="text-muted-foreground font-medium">Scholarships Awarded</div>
            </div>
            <div className="glassmorphism rounded-2xl p-8 border border-accent/20">
              <div className="flex items-center justify-center mb-4">
                <Target className="h-8 w-8 text-accent" />
              </div>
              <div className="text-4xl md:text-5xl font-bold text-accent mb-2">8</div>
              <div className="text-muted-foreground font-medium">Years Excellence</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary/70 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;