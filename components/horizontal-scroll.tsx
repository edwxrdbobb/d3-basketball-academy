"use client"
import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ScrollToPlugin } from "gsap/ScrollToPlugin"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {  ShoppingBasketIcon as Basketball, Trophy, Users, GraduationCap, Target, Award, Star, Dumbbell, Camera, Play, CheckCircle, ArrowRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)

// Helper function for getting scroll position
function getScrollPosition(animation: any, progress?: number) {
  let p = gsap.utils.clamp(0, 1, progress || 0),
      nested = !animation.scrollTrigger,
      st = nested ? animation.parent.scrollTrigger : animation.scrollTrigger,
      containerAnimation = st.vars.containerAnimation,
      range = st.end - st.start,
      position = st.start + range * p;
  
  if (containerAnimation) {
    st = containerAnimation.scrollTrigger;
    return (st.start + (st.end - st.start) * (position / containerAnimation.duration()));
  } else if (nested) {
    let start = st.start + (animation.startTime() / animation.parent.duration()) * range,
        end = st.start + ((animation.startTime() + animation.duration()) / animation.parent.duration()) * range;
    return start + (end - start) * p;
  }
  return position;
}

export default function HorizontalScroll() {
  const containerRef = useRef(null)
  const scrollContainerRef = useRef(null)

  useEffect(() => {
    if (!containerRef.current || !scrollContainerRef.current) return

    const ctx = gsap.context(() => {
      let sections = gsap.utils.toArray(".horizontal-panel")

      let scrollTween = gsap.to(sections, {
        xPercent: -100 * (sections.length - 3),
        ease: "none",
        scrollTrigger: {
          trigger: scrollContainerRef.current,
          pin: true,
          scrub: 0.1,
          end: () => `+=${(sections.length - 3) * window.innerWidth / 3}`,
          snap: 1 / (sections.length - 2),
        }
      })

      gsap.set(".panel-box", { y: 100, opacity: 0 })

      gsap.to(".panel-box-1", {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: ".panel-box-1",
          containerAnimation: scrollTween,
          start: "left center",
          toggleActions: "play none none reset",
        }
      })

      gsap.to(".panel-box-2", {
        y: 0,
        opacity: 1,
        scale: 1.1,
        ease: "none",
        scrollTrigger: {
          trigger: ".panel-box-2",
          containerAnimation: scrollTween,
          start: "center 80%",
          end: "center 20%",
          scrub: true,
        }
      })

      ScrollTrigger.create({
        trigger: ".panel-box-3",
        containerAnimation: scrollTween,
        toggleClass: "active",
        start: "center 60%",
      })

      ScrollTrigger.create({
        trigger: ".panel-4",
        containerAnimation: scrollTween,
        start: "center 65%",
        end: "center 51%",
        onEnter: () => {
          gsap.to(".panel-box-4", {
            backgroundColor: "#d4ff00",
            duration: 0.3
          })
        },
        onLeave: () => {
          gsap.to(".panel-box-4", {
            backgroundColor: "#1e3a8a",
            duration: 0.3
          })
        },
      })

    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={containerRef} className="horizontal-scroll-section py-16 py-20 bg-gradient-to-br from-d3-medium-blue via-d3-darker-blue to-d3-dark-blue">
            <div className="text-center mb-16">
                <h2 className="text-5xl md:text-6xl font-black text-black dark:text-white mb-4 tracking-tight">BEST PROGRAMS</h2>
                <p className="text-xl text-gray-400 dark:text-white/80">Choose your path to excellence</p>
            </div>

      <div ref={scrollContainerRef} className="horizontal-container h-screen overflow-hidden">
        <div className="horizontal-wrapper flex h-full">
          {/* Panel 1 - Mini Ballers */}
          <div className="horizontal-panel flex-shrink-0 w-1/3 h-full flex items-center justify-center panel-1 px-8">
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
          </div>

          

          {/* Panel 2 - Junior League */}
          <div className="horizontal-panel flex-shrink-0 w-1/3 h-full flex items-center justify-center px-8 panel-2 bg-black bg-opacity-50 backdrop-blur-md">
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
          </div>

          {/* Panel 3 - Senior Development */}
          <div className="horizontal-panel flex-shrink-0 w-1/3 h-full flex items-center justify-center px-8 panel-3 bg-black bg-opacity-50 backdrop-blur-md">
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
          </div>

          {/* Panel 4 - Elite Program */}
          <div className="horizontal-panel flex-shrink-0 w-1/3 h-full flex items-center justify-center px-8 panel-4 bg-black bg-opacity-50 backdrop-blur-md">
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
          </div>

          {/* Panel 5 - Facilities */}
          <div className="horizontal-panel flex-shrink-0 w-1/3 h-full flex items-center justify-center px-8 panel-5 bg-black bg-opacity-50 backdrop-blur-md">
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
          </div>
        </div>
      </div>

      <div className="final-panel min-h-screen flex items-center justify-center px-8 bg-gradient-to-br from-black via-d3-dark-blue to-d3-darker-blue">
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
  )
}