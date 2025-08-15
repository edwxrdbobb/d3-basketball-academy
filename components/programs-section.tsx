import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  ShoppingBasketIcon as Basketball,
  Users,
  GraduationCap,
  Dumbbell,
  Trophy,
  Star,
} from "lucide-react"

export default function Programs(){

    return(
        <>
            <section id="programs" className="py-20 bg-gradient-to-br from-d3-medium-blue via-d3-darker-blue to-d3-dark-blue">
            <div className="container">
            <div className="text-center mb-16">
                <h2 className="text-5xl md:text-6xl font-black text-white mb-4 tracking-tight">BEST PROGRAMS</h2>
                <p className="text-xl text-white/80">Choose your path to excellence</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Mini Ballers */}
                <Card className="bg-black/40 border-d3-light-blue/30 backdrop-blur-sm hover:scale-105 transition-all duration-300 group">
                <CardHeader className="pb-4">
                    <div className="w-full h-48 bg-gradient-to-br from-d3-lime to-lime-500 rounded-lg mb-4 flex items-center justify-center">
                    <Basketball className="h-16 w-16 text-black" />
                    </div>
                    <Badge className="bg-d3-lime text-black font-bold w-fit">AGES 6-9</Badge>
                    <CardTitle className="text-white text-xl font-bold">MINI BALLERS</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p className="text-white/80">Foundation skills and fun introduction to basketball fundamentals</p>
                    <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-d3-lime">$50</span>
                    <Button className="bg-d3-lime hover:bg-lime-500 text-black font-bold">JOIN NOW</Button>
                    </div>
                </CardContent>
                </Card>

                {/* Junior League */}
                <Card className="bg-black/40 border-d3-light-blue/30 backdrop-blur-sm hover:scale-105 transition-all duration-300 group">
                <CardHeader className="pb-4">
                    <div className="w-full h-48 bg-gradient-to-br from-d3-light-blue to-d3-medium-blue rounded-lg mb-4 flex items-center justify-center">
                    <Trophy className="h-16 w-16 text-white" />
                    </div>
                    <Badge className="bg-d3-light-blue text-d3-dark-blue font-bold w-fit">AGES 10-14</Badge>
                    <CardTitle className="text-white text-xl font-bold">JUNIOR LEAGUE</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p className="text-white/80">Skill development and competitive play with structured training</p>
                    <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-d3-lime">$75</span>
                    <Button className="bg-d3-lime hover:bg-lime-500 text-black font-bold">JOIN NOW</Button>
                    </div>
                </CardContent>
                </Card>

                {/* Senior Development */}
                <Card className="bg-black/40 border-d3-light-blue/30 backdrop-blur-sm hover:scale-105 transition-all duration-300 group">
                <CardHeader className="pb-4">
                    <div className="w-full h-48 bg-gradient-to-br from-d3-very-light-blue to-d3-light-blue rounded-lg mb-4 flex items-center justify-center">
                    <GraduationCap className="h-16 w-16 text-d3-dark-blue" />
                    </div>
                    <Badge className="bg-d3-very-light-blue text-d3-dark-blue font-bold w-fit">AGES 15-18</Badge>
                    <CardTitle className="text-white text-xl font-bold">SENIOR DEVELOPMENT</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p className="text-white/80">Advanced training and scholarship preparation for serious athletes</p>
                    <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-d3-lime">$100</span>
                    <Button className="bg-d3-lime hover:bg-lime-500 text-black font-bold">JOIN NOW</Button>
                    </div>
                </CardContent>
                </Card>

                {/* Elite Program */}
                <Card className="bg-black/40 border-d3-light-blue/30 backdrop-blur-sm hover:scale-105 transition-all duration-300 group">
                <CardHeader className="pb-4">
                    <div className="w-full h-48 bg-gradient-to-br from-d3-lime to-yellow-400 rounded-lg mb-4 flex items-center justify-center">
                    <Star className="h-16 w-16 text-black" />
                    </div>
                    <Badge className="bg-d3-lime text-black font-bold w-fit">AGES 18-21</Badge>
                    <CardTitle className="text-white text-xl font-bold">ELITE PROGRAM</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p className="text-white/80">Professional-level training for elite athletes and future pros</p>
                    <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-d3-lime">$150</span>
                    <Button className="bg-d3-lime hover:bg-lime-500 text-black font-bold">JOIN NOW</Button>
                    </div>
                </CardContent>
                </Card>

                {/* Facilities */}
                <Card className="bg-black/40 border-d3-light-blue/30 backdrop-blur-sm hover:scale-105 transition-all duration-300 group">
                <CardHeader className="pb-4">
                    <div className="w-full h-48 bg-gradient-to-br from-d3-darker-blue to-d3-dark-blue rounded-lg mb-4 flex items-center justify-center">
                    <Dumbbell className="h-16 w-16 text-white" />
                    </div>
                    <Badge className="bg-d3-darker-blue text-white font-bold w-fit">ALL AGES</Badge>
                    <CardTitle className="text-white text-xl font-bold">GYM ACCESS</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p className="text-white/80">Modern gym, court, and pool facilities for comprehensive training</p>
                    <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-d3-lime">$30</span>
                    <Button className="bg-d3-lime hover:bg-lime-500 text-black font-bold">ACCESS NOW</Button>
                    </div>
                </CardContent>
                </Card>

                {/* Coaching */}
                <Card className="bg-black/40 border-d3-light-blue/30 backdrop-blur-sm hover:scale-105 transition-all duration-300 group">
                <CardHeader className="pb-4">
                    <div className="w-full h-48 bg-gradient-to-br from-d3-medium-blue to-d3-darker-blue rounded-lg mb-4 flex items-center justify-center">
                    <Users className="h-16 w-16 text-white" />
                    </div>
                    <Badge className="bg-d3-medium-blue text-white font-bold w-fit">COACHES</Badge>
                    <CardTitle className="text-white text-xl font-bold">COACHES CLINIC</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p className="text-white/80">Training program for aspiring coaches and volunteers</p>
                    <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-d3-lime">$80</span>
                    <Button className="bg-d3-lime hover:bg-lime-500 text-black font-bold">ENROLL NOW</Button>
                    </div>
                </CardContent>
                </Card>
            </div>
            </div>
        </section>
        </>
    )
}