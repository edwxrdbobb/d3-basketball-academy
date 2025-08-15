"use client"
import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

interface BasketballAnimationProps {
  size?: "sm" | "md" | "lg"
  animation?: "dribble" | "spin" | "bounce" | "float"
  color?: string
}

export default function BasketballAnimation({ 
  size = "md", 
  animation = "dribble",
  color = "#d4ff00" 
}: BasketballAnimationProps) {
  const ballRef = useRef(null)

  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-16 h-16", 
    lg: "w-24 h-24"
  }

  useEffect(() => {
    if (!ballRef.current) return

    const ctx = gsap.context(() => {
      const ball = ballRef.current
      
      switch (animation) {
        case "dribble":
          gsap.to(ball, {
            y: -20,
            duration: 0.5,
            ease: "power2.out",
            yoyo: true,
            repeat: -1
          })
          break
          
        case "spin":
          gsap.to(ball, {
            rotation: 360,
            duration: 2,
            ease: "none",
            repeat: -1
          })
          break
          
        case "bounce":
          gsap.to(ball, {
            y: -30,
            duration: 0.6,
            ease: "bounce.out",
            yoyo: true,
            repeat: -1
          })
          break
          
        case "float":
          gsap.to(ball, {
            y: -10,
            duration: 2,
            ease: "power1.inOut",
            yoyo: true,
            repeat: -1
          })
          break
      }
    }, ballRef)

    return () => ctx.revert()
  }, [animation])

  return (
    <div 
      ref={ballRef}
      className={`${sizeClasses[size]} relative rounded-full flex items-center justify-center`}
      style={{ backgroundColor: color }}
    >
      {/* Basketball lines */}
      <svg viewBox="0 0 100 100" className="w-full h-full absolute">
        <path
          d="M 10 50 Q 50 10 90 50 Q 50 90 10 50"
          stroke="#333"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M 50 10 Q 50 50 50 90"
          stroke="#333"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M 10 50 Q 50 50 90 50"
          stroke="#333"
          strokeWidth="2"
          fill="none"
        />
      </svg>
    </div>
  )
}

export function BasketballCourt({ children }: { children: React.ReactNode }) {
  const courtRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".court-line", {
        scaleX: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: courtRef.current,
          start: "top 80%"
        }
      })
    }, courtRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={courtRef} className="relative">
      {/* Basketball court background */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-100 to-orange-200 dark:from-orange-900/20 dark:to-orange-800/20 rounded-lg">
        {/* Court lines */}
        <svg viewBox="0 0 400 200" className="w-full h-full opacity-20">
          <rect x="10" y="10" width="380" height="180" stroke="#8B4513" strokeWidth="2" fill="none" className="court-line" />
          <circle cx="200" cy="100" r="40" stroke="#8B4513" strokeWidth="2" fill="none" className="court-line" />
          <line x1="200" y1="10" x2="200" y2="190" stroke="#8B4513" strokeWidth="2" className="court-line" />
          <path d="M 10 60 Q 60 100 10 140" stroke="#8B4513" strokeWidth="2" fill="none" className="court-line" />
          <path d="M 390 60 Q 340 100 390 140" stroke="#8B4513" strokeWidth="2" fill="none" className="court-line" />
        </svg>
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  )
}

export function BasketballHoop() {
  const hoopRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hoop-part", {
        y: -50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "bounce.out",
        scrollTrigger: {
          trigger: hoopRef.current,
          start: "top 80%"
        }
      })
    }, hoopRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={hoopRef} className="flex flex-col items-center">
      {/* Backboard */}
      <div className="hoop-part w-20 h-12 bg-white border-2 border-gray-400 rounded-sm mb-2"></div>
      {/* Rim */}
      <div className="hoop-part w-16 h-4 border-4 border-orange-600 rounded-full mb-1"></div>
      {/* Net */}
      <div className="hoop-part flex space-x-1">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="w-0.5 h-8 bg-white opacity-80"></div>
        ))}
      </div>
    </div>
  )
}
