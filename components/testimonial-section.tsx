
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ShoppingBasketIcon as Basketball,
  Users,
  Trophy,
  Star,
} from "lucide-react"

export default function TestimonialSections(){

    return(
        <>
            <section className="py-20 bg-gradient-to-br from-d3-darker-blue via-d3-medium-blue to-d3-light-blue">
                <div className="container">
                <div className="text-center mb-16">
                    <h2 className="text-5xl md:text-6xl font-black text-white mb-4 tracking-tight">WHAT PROS SAY</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <Card className="bg-black/40 border-d3-light-blue/30 backdrop-blur-sm p-8">
                    <CardContent className="space-y-6">
                        <div className="flex items-center space-x-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-d3-lime to-lime-500 rounded-full flex items-center justify-center">
                            <Users className="h-8 w-8 text-black" />
                        </div>
                        <div>
                            <h3 className="text-white font-bold text-lg">UNMATCHED QUALITY AND</h3>
                            <h3 className="text-d3-lime font-bold text-lg">PERFORMANCE</h3>
                        </div>
                        </div>
                        <p className="text-white/80 text-lg leading-relaxed">
                        "My child learned more than basketball—he grew into a leader. The coaching staff at D3 focuses on
                        character development alongside athletic excellence."
                        </p>
                        <div className="flex items-center space-x-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <Star key={star} className="h-5 w-5 fill-d3-lime text-d3-lime" />
                        ))}
                        </div>
                        <p className="text-white/60">— Parent of U14 Player</p>
                    </CardContent>
                    </Card>

                    <Card className="bg-black/40 border-d3-light-blue/30 backdrop-blur-sm p-8">
                    <CardContent className="space-y-6">
                        <div className="flex items-center space-x-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-d3-light-blue to-d3-medium-blue rounded-full flex items-center justify-center">
                            <Trophy className="h-8 w-8 text-white" />
                        </div>
                        <div>
                            <h3 className="text-white font-bold text-lg">THE BEST TRAINING</h3>
                            <h3 className="text-d3-lime font-bold text-lg">FOR CHAMPIONS!</h3>
                        </div>
                        </div>
                        <p className="text-white/80 text-lg leading-relaxed">
                        "Thanks to D3, I got a scholarship and made my school's first team! The training here prepared me for
                        the next level of competition."
                        </p>
                        <div className="flex items-center space-x-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <Star key={star} className="h-5 w-5 fill-d3-lime text-d3-lime" />
                        ))}
                        </div>
                        <p className="text-white/60">— U18 Elite Player</p>
                    </CardContent>
                    </Card>
                </div>
                </div>
            </section>
        </>
    )
}