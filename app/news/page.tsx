
"use client"
import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Calendar, User } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import News from "@/components/News"

gsap.registerPlugin(ScrollTrigger)

const newsArticles = [
  {
    title: "D3 Academy Wins Regional Championship",
    date: "2025-07-15",
    author: "Coach John Doe",
    excerpt: "Our U18 team has made us proud by winning the regional championship in a thrilling final match.",
    image: "/images/news-1.jpg",
    link: "/news/regional-championship"
  },
  {
    title: "Scholarship Success: Two More Athletes Head to the US",
    date: "2025-07-10",
    author: "Jane Smith",
    excerpt: "We are thrilled to announce that two of our brightest stars have earned full athletic scholarships to colleges in the United States.",
    image: "/images/news-2.jpg",
    link: "/news/scholarship-success"
  },
  {
    title: "New Training Facility Opens",
    date: "2025-07-05",
    author: "David Kamara",
    excerpt: "Our brand new, state-of-the-art training facility is now open to all D3 athletes, featuring an NBA-grade court.",
    image: "/images/news-3.jpg",
    link: "/news/new-facility"
  },
  {
    title: "Community Day: Giving Back to Freetown",
    date: "2025-06-28",
    author: "Coach John Doe",
    excerpt: "D3 Academy hosted a successful community day, providing free coaching clinics and fun activities for local children.",
    image: "/images/news-4.jpg",
    link: "/news/community-day"
  }
];

export default function NewsPage() {
  const containerRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".anim-fade-in-up", {
        opacity: 0,
        y: 60,
        duration: 1,
        stagger: 0.2,
        scrollTrigger: {
          trigger: ".news-grid",
          start: "top 85%",
        },
      })

      gsap.from(".basketball-anim", {
        y: -200,
        opacity: 0,
        duration: 1.5,
        ease: "bounce.out",
        scrollTrigger: {
          trigger: ".page-header",
          start: "top center",
        }
      })
    }, containerRef)
    return () => ctx.revert()
  }, [])

  return (
    <News />
  )
}


