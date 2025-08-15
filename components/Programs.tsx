import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, Trophy, GraduationCap, Zap, Clock, Target, ArrowRight } from "lucide-react";

const Programs = () => {
  const programs = [
    {
      id: 1,
      title: "Mini Ballers",
      age: "Ages 6-9",
      price: "Le 30/month",
      description: "Fun introduction to basketball fundamentals with focus on coordination and teamwork.",
      features: ["Basic skills development", "Fun games & activities", "Character building", "Parent involvement"],
      icon: <Users className="h-6 w-6" />,
      popular: false,
      accent: "primary"
    },
    {
      id: 2,
      title: "Junior Development",
      age: "Ages 10-14",
      price: "Le 50/month",
      description: "Structured training program focusing on skill development and competitive play.",
      features: ["Advanced skill training", "Competitive leagues", "Strength & conditioning", "Academic support"],
      icon: <Trophy className="h-6 w-6" />,
      popular: true,
      accent: "secondary"
    },
    {
      id: 3,
      title: "Elite Academy",
      age: "Ages 15-18",
      price: "Le 75/month",
      description: "High-performance training for serious athletes pursuing scholarships and professional opportunities.",
      features: ["Elite-level coaching", "College prep support", "Scholarship assistance", "Mental performance"],
      icon: <GraduationCap className="h-6 w-6" />,
      popular: false,
      accent: "accent"
    },
    {
      id: 4,
      title: "Performance Training",
      age: "All Ages",
      price: "Le 40/month",
      description: "Specialized strength and conditioning program designed for basketball players.",
      features: ["Injury prevention", "Athletic performance", "Nutrition guidance", "Recovery protocols"],
      icon: <Zap className="h-6 w-6" />,
      popular: false,
      accent: "primary"
    },
    {
      id: 5,
      title: "Skills Clinic",
      age: "Ages 8-16",
      price: "Le 25/session",
      description: "Intensive skills workshops focusing on specific basketball techniques and fundamentals.",
      features: ["Shooting mechanics", "Ball handling", "Defensive techniques", "Game situations"],
      icon: <Target className="h-6 w-6" />,
      popular: false,
      accent: "secondary"
    },
    {
      id: 6,
      title: "Summer Camp",
      age: "Ages 6-18",
      price: "Le 200/week",
      description: "Comprehensive summer basketball camp with full-day activities and advanced training.",
      features: ["Full-day activities", "Multiple skill levels", "Guest coaches", "Tournament play"],
      icon: <Clock className="h-6 w-6" />,
      popular: false,
      accent: "accent"
    }
  ];

  const getAccentClass = (accent: string) => {
    switch (accent) {
      case "primary": return "border-primary/30 hover:border-primary/50";
      case "secondary": return "border-secondary/30 hover:border-secondary/50";
      case "accent": return "border-accent/30 hover:border-accent/50";
      default: return "border-primary/30 hover:border-primary/50";
    }
  };

  const getIconClass = (accent: string) => {
    switch (accent) {
      case "primary": return "text-primary bg-primary/10";
      case "secondary": return "text-secondary bg-secondary/10";
      case "accent": return "text-accent bg-accent/10";
      default: return "text-primary bg-primary/10";
    }
  };

  return (
    <section id="programs" className="py-32 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-secondary rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-20 animate-fade-in">
          <Badge variant="outline" className="mb-6 text-primary border-primary/30 px-4 py-2">
            Training Programs
          </Badge>
          <h2 className="text-5xl md:text-7xl font-heading font-black mb-8">
            CHOOSE YOUR 
            <span className="text-gradient block"> PATH TO EXCELLENCE</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-medium">
            From beginner fundamentals to elite development, discover comprehensive programs 
            designed to unlock every player's potential at D3 Academy Academy.
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <Card 
              key={program.id} 
              className={`relative overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 card-shadow glassmorphism border-2 ${getAccentClass(program.accent)} group`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {program.popular && (
                <div className="absolute top-4 right-4 z-10">
                  <Badge className="secondary-gradient text-secondary-foreground font-bold">Most Popular</Badge>
                </div>
              )}
              
              <CardHeader className="pb-6">
                <div className="flex items-center justify-between mb-6">
                  <div className={`p-4 rounded-2xl ${getIconClass(program.accent)}`}>
                    {program.icon}
                  </div>
                  <div className="text-right">
                    {/* <div className="text-3xl font-bold text-foreground">{program.price}</div> */}
                    <div className="text-sm text-muted-foreground font-medium">{program.age}</div>
                  </div>
                </div>
                <CardTitle className="text-2xl font-heading">{program.title}</CardTitle>
                <p className="text-muted-foreground leading-relaxed">{program.description}</p>
              </CardHeader>
              
              <CardContent className="pt-0">
                <ul className="space-y-4 mb-8">
                  {program.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm">
                      <div className={`w-2 h-2 rounded-full mr-4 flex-shrink-0 ${program.accent === 'primary' ? 'bg-primary' : program.accent === 'secondary' ? 'bg-secondary' : 'bg-accent'}`}></div>
                      <span className="font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Button 
                  className={`w-full ${program.popular ? 'hero-gradient text-primary-foreground' : 'bg-card-foreground hover:bg-primary hover:text-primary-foreground'} group-hover:scale-105 transition-all duration-300 py-3 font-bold group/btn`}
                >
                  Join Program
                  <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-20">
          <div className="glassmorphism rounded-3xl p-12 border border-primary/20 max-w-4xl mx-auto">
            <h3 className="text-3xl font-heading font-bold mb-6">Not sure which program fits your goals?</h3>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let our expert coaches help you find the perfect training path to unlock your basketball potential.
            </p>
            <Button 
              size="lg" 
              className="hero-gradient text-primary-foreground hover:opacity-90 transition-all duration-300 px-10 py-4 text-lg font-bold rounded-2xl glow-effect"
            >
              Schedule Free Assessment
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Programs;