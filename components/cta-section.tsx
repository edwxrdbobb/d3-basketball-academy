import { Button } from "@/components/ui/button"
import {
  ShoppingBasketIcon as Basketball,
  ArrowRight,
} from "lucide-react"

export default function CtaSection(){

    return(
        <>
            <section className="py-20 bg-gradient-to-br from-d3-dark-blue via-d3-darker-blue to-brand-900">
                <div className="container text-center">
                <div className="max-w-3xl mx-auto space-y-8">
                    <h2 className="text-5xl md:text-6xl font-black text-white tracking-tight">
                    JOIN THE <span className="text-d3-lime">FAMILY</span>
                    </h2>
                    <p className="text-xl text-white/80 leading-relaxed">
                    Whether you're a young player, a supportive parent, or a coach with a vision — there's a place for you at
                    D3 Basketball Academy.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-6 justify-center">
                    <Button size="lg" className="bg-d3-lime hover:bg-lime-500 text-black font-bold text-lg px-8 py-4 h-auto">
                        👉 REGISTER TODAY
                        <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                    <Button
                        size="lg"
                        variant="outline"
                        className="border-2 border-white text-white hover:bg-white hover:text-black font-bold text-lg px-8 py-4 h-auto bg-transparent"
                    >
                        📞 CONTACT US
                    </Button>
                    </div>
                </div>
                </div>
            </section>
        </>
    )
}