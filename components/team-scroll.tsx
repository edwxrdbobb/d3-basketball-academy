"use client"
import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Image from "next/image"

gsap.registerPlugin(ScrollTrigger)

const teamMembers = [
  {
    name: "Coach John Doe",
    title: "Head Coach",
    image: "/images/coach-1.png"
  },
  {
    name: "Jane Smith",
    title: "Assistant Coach",
    image: "/images/coach-2.png"
  },
  {
    name: "David Kamara",
    title: "Academic Mentor",
    image: "/images/mentor-1.png"
  },
  {
    name: "Aminata Sesay",
    title: "Operations Manager",
    image: "/images/mentor-2.png"
  }
];

export default function TeamScroll() {
  const containerRef = useRef(null)
  const cardsRef = useRef(null)
  const scrubRef = useRef<gsap.core.Tween | null>(null)
  const seamlessLoopRef = useRef<gsap.core.Timeline | null>(null)
  const playheadRef = useRef({ offset: 0 })
  const triggerRef = useRef<ScrollTrigger | null>(null)

  useEffect(() => {
    if (!cardsRef.current) return;

    const ctx = gsap.context(() => {
      let iteration = 0;
      const spacing = 0.1;
      const snapTime = gsap.utils.snap(spacing);
      const cards = gsap.utils.toArray(".team-card");

      const animateFunc = (element: any) => {
        const tl = gsap.timeline();
        tl.fromTo(element, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, zIndex: 100, duration: 0.5, yoyo: true, repeat: 1, ease: "power1.in", immediateRender: false })
          .fromTo(element, { xPercent: 400 }, { xPercent: -400, duration: 1, ease: "none", immediateRender: false }, 0);
        return tl;
      };

      seamlessLoopRef.current = buildSeamlessLoop(cards, spacing, animateFunc);
      const wrapTime = gsap.utils.wrap(0, seamlessLoopRef.current.duration());

      scrubRef.current = gsap.to(playheadRef.current, {
        offset: 0,
        onUpdate() {
          if (seamlessLoopRef.current) {
            seamlessLoopRef.current.time(wrapTime(playheadRef.current.offset));
          }
        },
        duration: 0.5,
        ease: "power3",
        paused: true
      });

      triggerRef.current = ScrollTrigger.create({
        start: 0,
        onUpdate(self) {
          if (!scrubRef.current || !seamlessLoopRef.current) return;
          let scroll = self.scroll();
          if (scroll > self.end - 1) {
            wrap(1, 2);
          } else if (scroll < 1 && self.direction < 0) {
            wrap(-1, self.end - 2);
          } else {
            scrubRef.current.vars.offset = (iteration + self.progress) * seamlessLoopRef.current.duration();
            scrubRef.current.invalidate().restart();
          }
        },
        end: "+=3000",
        pin: ".team-gallery"
      });

      const progressToScroll = (progress: number) => triggerRef.current ? gsap.utils.clamp(1, triggerRef.current.end - 1, gsap.utils.wrap(0, 1, progress) * triggerRef.current.end) : 0;

      const wrap = (iterationDelta: number, scrollTo: number) => {
        iteration += iterationDelta;
        if (triggerRef.current) {
          triggerRef.current.scroll(scrollTo);
          triggerRef.current.update();
        }
      };

      const scrollToOffset = (offset: number) => {
        if (!seamlessLoopRef.current) return;
        let snappedTime = snapTime(offset);
        let progress = (snappedTime - seamlessLoopRef.current.duration() * iteration) / seamlessLoopRef.current.duration();
        let scroll = progressToScroll(progress);
        if (progress >= 1 || progress < 0) {
          return wrap(Math.floor(progress), scroll);
        }
        if (triggerRef.current) {
          triggerRef.current.scroll(scroll);
        }
      };

      ScrollTrigger.addEventListener("scrollEnd", () => scrollToOffset(scrubRef.current?.vars.offset));

      function buildSeamlessLoop(items: any[], spacing: number, animateFunc: (element: any) => gsap.core.Timeline) {
        let rawSequence = gsap.timeline({ paused: true });
        let seamlessLoop = gsap.timeline({
          paused: true,
          repeat: -1,
          onRepeat() {
            // @ts-ignore
            this._time === this._dur && (this._tTime += this._dur - 0.01);
          },
          onReverseComplete() {
            // @ts-ignore
            this.totalTime(this.rawTime() + this.duration() * 100);
          }
        });

        let cycleDuration = spacing * items.length;
        let dur: number | undefined;

        items.concat(items).concat(items).forEach((item, i) => {
          let anim = animateFunc(items[i % items.length]);
          rawSequence.add(anim, i * spacing);
          if (dur === undefined) {
            dur = anim.duration();
          }
        });

        if (dur) {
          seamlessLoop.fromTo(rawSequence, {
            time: cycleDuration + dur / 2
          }, {
            time: "+=" + cycleDuration,
            duration: cycleDuration,
            ease: "none"
          });
        }
        return seamlessLoop;
      }

    }, containerRef)

    return () => {
      ctx.revert()
      if(triggerRef.current) {
        triggerRef.current.kill()
      }
    };

  }, [])

  return (
    <div ref={containerRef} className="team-scroll-section py-20 bg-background dark:bg-[#070e1d]">
        <div className="team-gallery h-screen overflow-hidden">
          <ul ref={cardsRef} className="cards-container absolute w-full h-full">
            {teamMembers.map((member, index) => (
              <li key={index} className="team-card absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72">
                <Card className="w-full h-96 bg-gradient-to-br from-d3-medium-blue to-d3-dark-blue border-d3-light-blue/30 shadow-lg">
                  <CardHeader className="text-center">
                    <div className="w-24 h-24 rounded-full mx-auto mb-4 overflow-hidden">
                      <Image src={member.image} alt={member.name} width={96} height={96} className="w-full h-full object-cover" />
                    </div>
                    <CardTitle className="text-white text-xl font-bold">{member.name}</CardTitle>
                    <p className="text-d3-lime">{member.title}</p>
                  </CardHeader>
                  <CardContent className="text-center text-white/80">
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ul>
        </div>
    </div>
  )
}

