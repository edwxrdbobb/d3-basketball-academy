import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Phone, Mail, Clock, MessageCircle, Users } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: <MapPin className="h-6 w-6" />,
      title: "Location",
      details: ["123 Basketball Avenue", "East End, Freetown", "Sierra Leone"],
      action: "Get Directions"
    },
    {
      icon: <Phone className="h-6 w-6" />,
      title: "Phone",
      details: ["+232 76 123 456", "+232 88 987 654"],
      action: "Call Now"
    },
    {
      icon: <Mail className="h-6 w-6" />,
      title: "Email",
      details: ["info@d3academys.sl", "admissions@d3academys.sl"],
      action: "Send Email"
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: "Training Hours",
      details: ["Mon-Fri: 3:00 PM - 8:00 PM", "Sat-Sun: 8:00 AM - 6:00 PM"],
      action: "View Schedule"
    }
  ];

  const socialLinks = [
    { name: "Facebook", handle: "@D3Academy", color: "bg-blue-500" },
    { name: "Instagram", handle: "@d3academys", color: "bg-pink-500" },
    { name: "Twitter", handle: "@d3basketballacademy", color: "bg-blue-400" },
    { name: "YouTube", handle: "D3 Academy", color: "bg-red-500" }
  ];

  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-20 animate-fade-in">
          <Badge variant="outline" className="mb-6 text-accent border-accent/30 px-4 py-2">
            Get In Touch
          </Badge>
          <h2 className="text-5xl md:text-7xl font-heading font-black mb-8">
            READY TO JOIN
            <span className="text-gradient block"> THE ACADEMY?</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto font-medium">
            Take the first step towards basketball excellence. Contact us today to learn more about our programs, 
            schedule a facility tour, or register for training sessions.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-6">
            <div>
              <h3 className="text-2xl font-heading font-bold mb-6 flex items-center">
                <MessageCircle className="h-6 w-6 text-primary mr-3" />
                Contact Information
              </h3>
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="glassmorphism rounded-2xl p-6 border border-primary/20 hover:border-primary/40 transition-all duration-300">
                    <div className="flex items-start space-x-4">
                      <div className="text-primary mt-1 bg-primary/10 p-3 rounded-xl">
                        {info.icon}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-foreground mb-3 text-lg">{info.title}</h4>
                        {info.details.map((detail, idx) => (
                          <p key={idx} className="text-muted-foreground font-medium mb-1">{detail}</p>
                        ))}
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="mt-3 p-0 h-auto text-primary hover:text-primary-hover font-semibold"
                        >
                          {info.action}
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Media */}
            <div>
              <h4 className="text-lg font-heading font-bold mb-4">Follow Us</h4>
              <div className="space-y-3">
                {socialLinks.map((social, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className={`w-8 h-8 ${social.color} rounded-full flex items-center justify-center`}>
                      <span className="text-white text-xs font-bold">{social.name[0]}</span>
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{social.name}</p>
                      <p className="text-muted-foreground text-sm">{social.handle}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="glassmorphism rounded-3xl border border-primary/20">
              <CardHeader className="p-8 pb-4">
                <CardTitle className="text-3xl font-heading flex items-center">
                  <Users className="h-8 w-8 text-primary mr-4" />
                  Send Us a Message
                </CardTitle>
                <p className="text-muted-foreground text-lg">
                  Fill out the form below and we'll get back to you within 24 hours. 
                  Let us know which program interests you most!
                </p>
              </CardHeader>
              <CardContent className="p-8 pt-4">
                <form className="space-y-8">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <label className="block text-sm font-bold text-foreground mb-3">
                        Full Name *
                      </label>
                      <input 
                        type="text"
                        className="w-full px-6 py-4 rounded-2xl border border-border bg-card focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-medium"
                        placeholder="Enter your full name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-foreground mb-3">
                        Age (if player)
                      </label>
                      <input 
                        type="number"
                        className="w-full px-6 py-4 rounded-2xl border border-border bg-card focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-medium"
                        placeholder="Player age"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Email Address *
                      </label>
                      <input 
                        type="email"
                        className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                        placeholder="Enter your email"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Phone Number *
                      </label>
                      <input 
                        type="tel"
                        className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                        placeholder="Enter your phone number"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Program Interest
                    </label>
                    <select className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all">
                      <option value="">Select a program</option>
                      <option value="mini-ballers">Mini Ballers (Ages 6-9)</option>
                      <option value="junior-development">Junior Development (Ages 10-14)</option>
                      <option value="elite-academy">Elite Academy (Ages 15-18)</option>
                      <option value="performance-training">Performance Training (All Ages)</option>
                      <option value="skills-clinic">Skills Clinic (Ages 8-16)</option>
                      <option value="summer-camp">Summer Camp (Ages 6-18)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Message *
                    </label>
                    <textarea 
                      rows={5}
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
                      placeholder="Tell us about your basketball goals, experience level, or any questions you have..."
                    ></textarea>
                  </div>

                  <div className="flex items-center space-x-3">
                    <input 
                      type="checkbox" 
                      id="newsletter"
                      className="w-4 h-4 text-primary bg-background border-border rounded focus:ring-primary/50 focus:ring-2"
                    />
                    <label htmlFor="newsletter" className="text-sm text-muted-foreground">
                      I'd like to receive updates about academy news and events
                    </label>
                  </div>

                  <Button 
                    type="submit"
                    size="lg"
                    className="w-full hero-gradient text-primary-foreground hover:opacity-90 transition-all duration-300 py-6 text-xl font-bold rounded-2xl glow-effect"
                  >
                    Send Message & Start Your Journey
                  </Button>
                </form>
              </CardContent>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-20 grid md:grid-cols-3 gap-8">
          <div className="glassmorphism rounded-3xl p-10 text-center border border-primary/20 hover:border-primary/40 transition-all duration-300 group">
            <div className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-300">📞</div>
            <h3 className="text-2xl font-heading font-bold mb-4 text-primary">Call to Register</h3>
            <p className="text-muted-foreground mb-6 font-medium">
              Speak directly with our admissions team
            </p>
            <Button className="hero-gradient text-primary-foreground hover:opacity-90 transition-all duration-300 px-6 py-3 font-bold rounded-xl">
              +232 76 123 456
            </Button>
          </div>

          <div className="glassmorphism rounded-3xl p-10 text-center border border-secondary/20 hover:border-secondary/40 transition-all duration-300 group">
            <div className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-300">🏀</div>
            <h3 className="text-2xl font-heading font-bold mb-4 text-secondary">Free Trial Session</h3>
            <p className="text-muted-foreground mb-6 font-medium">
              Experience our training firsthand
            </p>
            <Button className="secondary-gradient text-secondary-foreground hover:opacity-90 transition-all duration-300 px-6 py-3 font-bold rounded-xl">
              Book Trial
            </Button>
          </div>

          <div className="glassmorphism rounded-3xl p-10 text-center border border-accent/20 hover:border-accent/40 transition-all duration-300 group">
            <div className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-300">🏫</div>
            <h3 className="text-2xl font-heading font-bold mb-4 text-accent">Visit Our Facility</h3>
            <p className="text-muted-foreground mb-6 font-medium">
              Tour our state-of-the-art academy
            </p>
            <Button className="bg-accent text-accent-foreground hover:opacity-90 transition-all duration-300 px-6 py-3 font-bold rounded-xl">
              Schedule Tour
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;