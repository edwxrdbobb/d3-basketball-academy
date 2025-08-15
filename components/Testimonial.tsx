import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Quote } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Amara Kamara",
      role: "Parent of Junior Player",
      location: "Freetown, Sierra Leone",
      text: "D3 Academy Academy has been a game-changer for my son. Not only has his basketball skills improved dramatically, but his confidence and discipline have grown tremendously. The coaches truly care about each child's development.",
      rating: 5,
      highlight: "Character Development"
    },
    {
      name: "Mohamed Sesay",
      role: "Former Academy Player",
      location: "Now studying in USA",
      text: "Thanks to D3 Academy Academy, I earned a scholarship to play college basketball in America. The training I received here prepared me not just for the court, but for life. Forever grateful to this incredible academy.",
      rating: 5,
      highlight: "Scholarship Success"
    },
    {
      name: "Fatima Bangura",
      role: "Parent of Elite Player",
      location: "Bo, Sierra Leone",
      text: "The academy's focus on both athletics and academics is remarkable. My daughter has excelled in both areas, and the support system here is unmatched. The coaches are like family to our children.",
      rating: 5,
      highlight: "Academic Excellence"
    },
    {
      name: "Ibrahim Koroma",
      role: "Academy Graduate",
      location: "Professional Player",
      text: "D3 Academy Academy taught me that basketball is more than just a game - it's about teamwork, perseverance, and giving back to the community. The lessons I learned here guide me every day as a professional player.",
      rating: 5,
      highlight: "Professional Success"
    },
    {
      name: "Adama Turay",
      role: "Community Leader",
      location: "Freetown, Sierra Leone",
      text: "This academy has transformed our community. The positive impact on our youth is incredible. These kids are not just better athletes, they're better students and citizens. D3 Academy Academy is a blessing.",
      rating: 5,
      highlight: "Community Impact"
    },
    {
      name: "Samuel Conteh",
      role: "Current Academy Player",
      location: "Age 16, Elite Program",
      text: "Being part of D3 Academy Academy has opened doors I never imagined. The training is intense but rewarding, and I know I'm being prepared for great opportunities. This place believes in us when we don't even believe in ourselves.",
      rating: 5,
      highlight: "Future Dreams"
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <Badge variant="outline" className="mb-4 text-secondary border-secondary">
            Success Stories
          </Badge>
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
            Hear From Our
            <span className="text-gradient"> Basketball Family</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            The real measure of our success is the impact we have on our players, families, 
            and community. Here's what they have to say about their D3 Academy Academy experience.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index} 
              className="relative overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2 card-shadow group bg-card/80 backdrop-blur-sm"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6">
                {/* Quote Icon */}
                <div className="text-accent/20 mb-4">
                  <Quote className="h-8 w-8" />
                </div>

                {/* Rating */}
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  "{testimonial.text}"
                </p>

                {/* Author Info */}
                <div className="border-t border-border pt-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                      <p className="text-xs text-muted-foreground">{testimonial.location}</p>
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {testimonial.highlight}
                    </Badge>
                  </div>
                </div>

                {/* Hover Effect Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-card rounded-2xl p-8 card-shadow">
            <h3 className="text-2xl font-heading font-bold mb-4">Ready to Start Your Success Story?</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Join hundreds of young athletes who have transformed their lives through basketball at D3 Academy Academy. 
              Your journey to excellence starts with a single step.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Badge variant="outline" className="text-accent border-accent px-4 py-2">
                💪 Train with Champions
              </Badge>
              <Badge variant="outline" className="text-secondary border-secondary px-4 py-2">
                🎓 Excel Academically
              </Badge>
              <Badge variant="outline" className="text-primary border-primary px-4 py-2">
                🌟 Build Character
              </Badge>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;