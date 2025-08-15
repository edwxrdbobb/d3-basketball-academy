"use client"
import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ShoppingBasketIcon as Basketball, Users, GraduationCap, Dumbbell, Trophy, Star, ArrowRight } from "lucide-react"
import Link from "next/link"
import BasketballAnimation, { BasketballCourt, BasketballHoop } from "@/components/basketball-animation"
import Programs from "@/components/Programs"

gsap.registerPlugin(ScrollTrigger)

export default function ProgramsPage() {
  const containerRef = useRef(null)

  useEffect(() => {
    // const ctx = gsap.context(() => {
    //   gsap.from(".anim-fade-in", {
    //     opacity: 0,
    //     y: 50,
    //     duration: 1,
    //     stagger: 0.2,
    //     scrollTrigger: {
    //       trigger: containerRef.current,
    //       start: "top 80%",
    //     },
    //   })
    // }, containerRef)
    // return () => ctx.revert()
  }, [])

  return (
    <>
      <Programs />
    </>
  )
}

