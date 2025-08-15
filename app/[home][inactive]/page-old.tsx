"use client"
import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  ShoppingBasketIcon as Basketball,
  Users,
  GraduationCap,
  Dumbbell,
  Trophy,
  Camera,
  Play,
  Star,
  ArrowRight,
  CheckCircle,
  Target,
  Award,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"

gsap.registerPlugin(ScrollTrigger)

import HorizontalScroll from "@/components/horizontal-scroll"
import Hero from "@/components/Hero"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background dark:bg-[#070e1d]">
      <Hero />
      <HorizontalScroll />
    </div>
  )
}
