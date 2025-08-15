import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ShoppingBasketIcon as Basketball,
  GraduationCap,
  Trophy,
  Camera,
  ArrowRight,
} from "lucide-react"

export default function NewsSection(){

    return(
        <>
            <section className="py-20 bg-gradient-to-br from-black via-d3-dark-blue to-black">
                <div className="container text-center">
                <h2 className="text-5xl md:text-6xl font-black text-white mb-4 tracking-tight">
                    <span className="text-d3-lime">CHECK</span> LATEST <span className="text-d3-lime">NEWS</span> NOW
                </h2>
                <p className="text-xl text-white/80 mb-12">Stay updated with D3's latest achievements and announcements</p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                    <Card className="bg-gradient-to-br from-d3-medium-blue to-d3-dark-blue border-none hover:scale-105 transition-all duration-300">
                    <CardHeader className="text-center p-8">
                        <Trophy className="h-12 w-12 text-d3-lime mx-auto mb-4" />
                        <CardTitle className="text-white text-xl font-bold">REGIONAL TOURNAMENT</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-white/80">🏆 D3 teams advance to Regional Championship in Ghana</p>
                    </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-d3-medium-blue to-d3-dark-blue border-none hover:scale-105 transition-all duration-300">
                    <CardHeader className="text-center p-8">
                        <GraduationCap className="h-12 w-12 text-d3-lime mx-auto mb-4" />
                        <CardTitle className="text-white text-xl font-bold">ACADEMIC EXCELLENCE</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-white/80">🎓 Academic Stars of the Month Announced</p>
                    </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-d3-medium-blue to-d3-dark-blue border-none hover:scale-105 transition-all duration-300">
                    <CardHeader className="text-center p-8">
                        <Camera className="h-12 w-12 text-d3-lime mx-auto mb-4" />
                        <CardTitle className="text-white text-xl font-bold">NEW GALLERY</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-white/80">📷 Training highlights and player spotlights</p>
                    </CardContent>
                    </Card>
                </div>

                <Button className="bg-d3-lime hover:bg-lime-500 text-black font-bold text-lg px-8 py-4 h-auto">
                    VIEW ALL NEWS
                    <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                </div>
            </section>
        </>
    )
}