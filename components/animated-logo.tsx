"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function AnimatedLogo() {
  const containerRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const scanLineRef = useRef<HTMLDivElement>(null)
  const [isRevealed, setIsRevealed] = useState(false)

  useEffect(() => {
    if (!containerRef.current || !logoRef.current) return

    // Initial reveal animation
    const revealTl = gsap.timeline({
      onComplete: () => setIsRevealed(true)
    })

    // Scan line reveal effect
    revealTl
      .fromTo(
        scanLineRef.current,
        { top: "0%" },
        { top: "100%", duration: 1.2, ease: "power2.inOut" }
      )
      .fromTo(
        logoRef.current,
        {
          clipPath: "inset(0 0 100% 0)",
          filter: "brightness(2) contrast(1.5)"
        },
        {
          clipPath: "inset(0 0 0% 0)",
          filter: "brightness(1) contrast(1)",
          duration: 1.2,
          ease: "power2.inOut"
        },
        "<"
      )
      .fromTo(
        glowRef.current,
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 0.8, ease: "power2.out" },
        "-=0.4"
      )

    // Scroll-driven animation: logo shrinks and moves to corner
    const scrollTl = gsap.timeline({
      scrollTrigger: {
        trigger: "#hero",
        start: "top top",
        end: "40% top",
        scrub: 1,
      }
    })

    scrollTl
      .to(containerRef.current, {
        scale: 0.3,
        x: "-42vw",
        y: "-38vh",
        ease: "none",
      })
      .to(glowRef.current, {
        opacity: 0,
        scale: 0.5,
        ease: "none",
      }, "<")

    // Continuous glow pulse animation
    gsap.to(glowRef.current, {
      opacity: 0.6,
      scale: 1.1,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    })

    return () => {
      ScrollTrigger.getAll().forEach(st => st.kill())
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-40 pointer-events-none"
    >
      {/* Glow effect */}
      <div
        ref={glowRef}
        className="absolute inset-0 -m-8 rounded-full opacity-0"
        style={{
          background: "radial-gradient(circle, oklch(0.7 0.2 45 / 0.3) 0%, transparent 70%)",
          filter: "blur(20px)",
        }}
      />

      {/* Scan line */}
      <div
        ref={scanLineRef}
        className="absolute left-0 right-0 h-[2px] z-20 pointer-events-none"
        style={{
          background: "linear-gradient(90deg, transparent, oklch(0.7 0.2 45), transparent)",
          boxShadow: "0 0 20px oklch(0.7 0.2 45), 0 0 40px oklch(0.7 0.2 45 / 0.5)",
        }}
      />

      {/* Logo container with glitch layers */}
      <div ref={logoRef} className="relative">
        {/* Glitch layer - red shift */}
        <div className="absolute inset-0 animate-glitch-1 opacity-0 mix-blend-screen">
          <Image
            src="/veilocitylight-logo.png"
            alt=""
            width={180}
            height={180}
            className="w-[180px] h-[180px] md:w-[220px] md:h-[220px]"
            style={{ filter: "hue-rotate(-30deg)" }}
            aria-hidden="true"
          />
        </div>

        {/* Glitch layer - cyan shift */}
        <div className="absolute inset-0 animate-glitch-2 opacity-0 mix-blend-screen">
          <Image
            src="/veilocitylight-logo.png"
            alt=""
            width={180}
            height={180}
            className="w-[180px] h-[180px] md:w-[220px] md:h-[220px]"
            style={{ filter: "hue-rotate(180deg)" }}
            aria-hidden="true"
          />
        </div>

        {/* Main logo */}
        <Image
          src="/veilocitylight-logo.png"
          alt="Veilocity"
          width={180}
          height={180}
          priority
          className="w-[180px] h-[180px] md:w-[220px] md:h-[220px] relative z-10"
        />

        {/* Horizontal scan lines overlay */}
        <div
          className="absolute inset-0 z-20 pointer-events-none opacity-20"
          style={{
            backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.3) 2px, rgba(0,0,0,0.3) 4px)",
          }}
        />
      </div>

      {/* Data fragments floating around */}
      {isRevealed && (
        <div className="absolute inset-0 -m-16">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute font-mono text-[8px] text-accent/40 animate-float-data"
              style={{
                top: `${20 + (i * 15)}%`,
                left: i % 2 === 0 ? "-20%" : "100%",
                animationDelay: `${i * 0.5}s`,
              }}
            >
              {["0x7f3a", "zkp://", "noir::", "proof", "hash", "0x00"][i]}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
