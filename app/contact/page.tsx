"use client"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Contact from "@/components/Contact"

gsap.registerPlugin(ScrollTrigger)

export default function ContactPage() {

  return (
    <>
      <Contact />
    </>
  )
}
