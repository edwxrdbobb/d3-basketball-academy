import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, ArrowRight, Trophy, GraduationCap, Users } from "lucide-react";

const News = () => {
  const newsItems = [
    {
      id: 1,
      title: "D3 Academy Academy Teams Advance to National Championships",
      excerpt: "Our U16 and U18 teams have secured their spots in the Sierra Leone National Basketball Championships, showcasing the exceptional talent and training at our academy.",
      date: "March 15, 2024",
      category: "Achievement",
      icon: <Trophy className="h-5 w-5" />,
      featured: true,
      image: "🏆"
    },
    {
      id: 2,
      title: "Five Academy Players Receive International Scholarships",
      excerpt: "We're proud to announce that five of our elite players have been awarded full scholarships to prestigious basketball programs in the United States and Europe.",
      date: "March 10, 2024",
      category: "Scholarships",
      icon: <GraduationCap className="h-5 w-5" />,
      featured: true,
      image: "🎓"
    },
    {
      id: 3,
      title: "New State-of-the-Art Training Facility Opens",
      excerpt: "Our expanded training facility featuring Olympic-standard courts, strength & conditioning center, and academic support rooms is now open to all academy players.",
      date: "February 28, 2024",
      category: "Facility",
      icon: <Users className="h-5 w-5" />,
      featured: false,
      image: "🏢"
    },
    {
      id: 4,
      title: "Community Outreach Program Reaches 1,000 Youth",
      excerpt: "Our community basketball clinics have now reached over 1,000 young people across Freetown, providing free training and life skills education.",
      date: "February 20, 2024",
      category: "Community",
      icon: <Users className="h-5 w-5" />,
      featured: false,
      image: "🤝"
    },
    {
      id: 5,
      title: "Academy Alumni Shines in Professional League",
      excerpt: "Former academy star Mohamed Bangura has been named MVP of the West African Basketball League, continuing our legacy of professional success.",
      date: "February 15, 2024",
      category: "Alumni",
      icon: <Trophy className="h-5 w-5" />,
      featured: false,
      image: "🌟"
    },
    {
      id: 6,
      title: "Summer Basketball Camp Registration Opens",
      excerpt: "Registration is now open for our intensive 4-week summer basketball camp featuring guest coaches from international leagues and advanced skill development.",
      date: "February 5, 2024",
      category: "Programs",
      icon: <Calendar className="h-5 w-5" />,
      featured: false,
      image: "☀️"
    }
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Achievement":
        return "bg-accent/10 text-accent border-accent/20";
      case "Scholarships":
        return "bg-secondary/10 text-secondary border-secondary/20";
      case "Facility":
        return "bg-primary/10 text-primary border-primary/20";
      case "Community":
        return "bg-purple-100 text-purple-700 border-purple-200 dark:bg-purple-900/20 dark:text-purple-300 dark:border-purple-800";
      case "Alumni":
        return "bg-orange-100 text-orange-700 border-orange-200 dark:bg-orange-900/20 dark:text-orange-300 dark:border-orange-800";
      case "Programs":
        return "bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-300 dark:border-blue-800";
      default:
        return "bg-muted text-muted-foreground border-border";
    }
  };

  const featuredNews = newsItems.filter(item => item.featured);
  const regularNews = newsItems.filter(item => !item.featured);

  return (
    <section id="news" className="py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <Badge variant="outline" className="mb-4 text-primary border-primary">
            Latest News & Updates
          </Badge>
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
            Stay Updated with
            <span className="text-gradient"> Academy Highlights</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Keep up with the latest achievements, announcements, and exciting developments 
            happening at D3 Academy Academy and in our basketball community.
          </p>
        </div>

        {/* Featured News */}
        <div className="mb-16">
          <h3 className="text-2xl font-heading font-bold mb-8 flex items-center">
            <span className="w-1 h-6 hero-gradient rounded-full mr-3"></span>
            Featured Stories
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            {featuredNews.map((item, index) => (
              <Card 
                key={item.id} 
                className="group overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2 card-shadow bg-gradient-to-br from-card to-card/80"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <div className="text-4xl">{item.image}</div>
                      <Badge variant="outline" className={getCategoryColor(item.category)}>
                        {item.icon}
                        <span className="ml-1">{item.category}</span>
                      </Badge>
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4 mr-1" />
                      {item.date}
                    </div>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">
                    {item.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {item.excerpt}
                  </p>
                  <Button 
                    variant="ghost" 
                    className="group/btn hover:bg-primary hover:text-white p-0 h-auto font-semibold"
                  >
                    Read Full Story
                    <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Regular News */}
        <div>
          <h3 className="text-2xl font-heading font-bold mb-8 flex items-center">
            <span className="w-1 h-6 secondary-gradient rounded-full mr-3"></span>
            Recent Updates
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {regularNews.map((item, index) => (
              <Card 
                key={item.id} 
                className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 card-shadow"
                style={{ animationDelay: `${(index + 2) * 0.1}s` }}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between mb-3">
                    <div className="text-2xl">{item.image}</div>
                    <Badge variant="outline" className={`${getCategoryColor(item.category)} text-xs`}>
                      {item.category}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg group-hover:text-primary transition-colors line-clamp-2">
                    {item.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-3">
                    {item.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3 mr-1" />
                      {item.date}
                    </div>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      className="text-xs hover:text-primary p-0 h-auto"
                    >
                      Read More
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="mt-16 text-center">
          <Card className="max-w-2xl mx-auto hero-gradient text-white overflow-hidden">
            <CardContent className="p-8">
              <h3 className="text-2xl font-heading font-bold mb-4">Stay In The Loop</h3>
              <p className="text-white/90 mb-6">
                Subscribe to our newsletter and never miss an update about D3 Academy Academy achievements, 
                upcoming events, and opportunities for young athletes.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input 
                  type="email" 
                  placeholder="Enter your email address"
                  className="flex-1 px-4 py-3 rounded-lg border-0 text-foreground focus:outline-none focus:ring-2 focus:ring-white/50"
                />
                <Button 
                  variant="secondary"
                  className="px-6 py-3 bg-white text-primary hover:bg-white/90 font-semibold"
                >
                  Subscribe
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default News;