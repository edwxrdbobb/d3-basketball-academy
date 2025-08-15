import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Trophy, Users, GraduationCap, Heart } from "lucide-react";
import coachingImage from "@/public/images/coaching-scene.jpg";
import facilityImage from "@/public/images/academy-facility.jpg";

const About = () => {
  const stats = [
    { icon: <Users className="h-8 w-8" />, number: "500+", label: "Students Trained" },
    { icon: <Trophy className="h-8 w-8" />, number: "25+", label: "Championships Won" },
    { icon: <GraduationCap className="h-8 w-8" />, number: "40+", label: "Scholarships Earned" },
    { icon: <Heart className="h-8 w-8" />, number: "8", label: "Years of Impact" },
  ];

  const values = [
    {
      title: "Excellence",
      description: "We strive for excellence in every aspect of our training, from technical skills to character development."
    },
    {
      title: "Community",
      description: "Building strong connections within the Sierra Leone basketball community and beyond."
    },
    {
      title: "Opportunity",
      description: "Creating pathways for young athletes to pursue their dreams through basketball."
    },
    {
      title: "Development",
      description: "Holistic player development focusing on athletic, academic, and personal growth."
    }
  ];

  return (
    <section id="about" className="py-32 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 left-0 w-96 h-96 bg-secondary rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-20 animate-fade-in">
          <Badge variant="outline" className="mb-6 text-accent border-accent/30 px-4 py-2">
            About D3 Academy Academy
          </Badge>
          <h2 className="text-5xl md:text-7xl font-heading font-black mb-8">
            BUILDING CHAMPIONS
            <span className="text-primary block"> ON & OFF THE COURT</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto font-medium">
            For over 8 years, D3 Academy Academy has been developing the next generation of basketball 
            talent in Sierra Leone, combining world-class training with academic excellence and character building.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-20 items-center mb-24">
          {/* Content */}
          <div className="space-y-10">
            <div className="glassmorphism rounded-3xl p-8 border border-primary/20">
              <h3 className="text-3xl font-heading font-bold mb-6 text-primary">Our Mission</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                To empower young athletes in Sierra Leone through basketball, providing them with the skills, 
                education, and opportunities to succeed in life. We believe in developing not just great players, 
                but great people who will positively impact their communities.
              </p>
            </div>

            <div className="glassmorphism rounded-3xl p-8 border border-secondary/20">
              <h3 className="text-3xl font-heading font-bold mb-6 text-secondary">Why Choose Us?</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-3 h-3 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-muted-foreground font-medium">Professional coaching staff with international experience</p>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-3 h-3 bg-secondary rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-muted-foreground font-medium">State-of-the-art facilities and equipment</p>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-3 h-3 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-muted-foreground font-medium">Proven track record of player development and scholarships</p>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-3 h-3 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-muted-foreground font-medium">Strong academic support and life skills development</p>
                </div>
              </div>
            </div>

            <Button className="hero-gradient text-primary-foreground hover:opacity-90 transition-all duration-300 px-8 py-4 text-lg font-bold rounded-2xl">
              Discover Our Story
            </Button>
          </div>

          {/* Images */}
          <div className="grid grid-cols-1 gap-8">
            <div className="relative group overflow-hidden rounded-3xl glassmorphism border border-accent/20">
              <img 
                src={coachingImage.src}
                alt="Coaching session at D3 Academy Academy" 
                className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-6 left-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <p className="font-bold text-xl">Professional Coaching</p>
                <p className="text-sm">World-class training methods</p>
              </div>
            </div>
            <div className="relative group overflow-hidden rounded-3xl glassmorphism border border-primary/20">
              <img 
                src={facilityImage.src} 
                alt="D3 Academy Academy facility" 
                className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-6 left-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <p className="font-bold text-xl">Modern Facilities</p>
                <p className="text-sm">State-of-the-art equipment</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-24">
          {stats.map((stat, index) => (
            <div key={index} className="glassmorphism rounded-3xl p-8 text-center border border-primary/20 hover:border-primary/40 transition-all duration-300 group">
              <div className="text-primary mb-6 flex justify-center group-hover:scale-110 transition-transform duration-300">
                {stat.icon}
              </div>
              <div className="text-4xl font-bold text-primary mb-3">{stat.number}</div>
              <div className="text-muted-foreground font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Values Section */}
        <div>
          <h3 className="text-4xl font-heading font-bold text-center mb-16">Our Core Values</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="glassmorphism rounded-3xl p-8 text-center border border-secondary/20 hover:border-secondary/40 transition-all duration-500 hover:-translate-y-2 group">
                <h4 className="text-2xl font-heading font-bold mb-6 text-secondary group-hover:scale-110 transition-transform duration-300">{value.title}</h4>
                <p className="text-muted-foreground leading-relaxed font-medium">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;