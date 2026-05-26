'use client';

import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Fade in animations for HUD elements
      gsap.from(".tech-ui", {
        opacity: 0,
        y: 20,
        duration: 1.5,
        stagger: 0.2,
        ease: "power4.out"
      });

      // Hero content parallax/fade
      gsap.to(".hero-content", {
        scrollTrigger: {
            trigger: ".hero-section",
            start: "top top",
            end: "bottom top",
            scrub: true,
        },
        y: -100,
        opacity: 0
      });

      // Feature Section 1: Titanium - Slide in from left
      gsap.fromTo(".section-1-content",
        { x: -100, opacity: 0 },
        {
            scrollTrigger: {
                trigger: ".section-1",
                start: "top 80%",
                end: "top 20%",
                scrub: 1,
            },
            x: 0,
            opacity: 1
        }
      );

      // Feature Section 2: Skeleton - Slide in from right
      gsap.fromTo(".section-2-content",
        { x: 100, opacity: 0 },
        {
            scrollTrigger: {
                trigger: ".section-2",
                start: "top 80%",
                end: "top 20%",
                scrub: 1,
            },
            x: 0,
            opacity: 1
        }
      );

      // Specs Grid: Reveal
      gsap.from(".spec-item", {
        scrollTrigger: {
            trigger: ".specs-section",
            start: "top 60%",
        },
        opacity: 0,
        y: 30,
        stagger: 0.1,
        duration: 1,
        ease: "power3.out"
      });

      // Final Brand Section: Pulse and reveal
      gsap.from(".final-text", {
        scrollTrigger: {
            trigger: ".final-section",
            start: "top center",
        },
        scale: 0.8,
        opacity: 0,
        duration: 2,
        ease: "expo.out"
      });

    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full bg-black">
      {/* HUD / Frame Overlays (Sticky) */}
      <div className="fixed inset-0 pointer-events-none z-30 p-12">
        <div className="absolute top-12 left-12 w-8 h-8 border-t-2 border-l-2 border-white/20" />
        <div className="absolute top-12 right-12 w-8 h-8 border-t-2 border-r-2 border-white/20" />
        <div className="absolute bottom-12 left-12 w-8 h-8 border-b-2 border-l-2 border-white/20" />
        <div className="absolute bottom-12 right-12 w-8 h-8 border-b-2 border-r-2 border-white/20" />

        <div className="tech-ui absolute top-24 left-12 flex flex-col gap-1">
          <span className="text-[#ff4500] text-[10px] font-bold tracking-widest uppercase">System Status: Active</span>
          <span className="text-white/40 text-[9px] font-mono tracking-tighter">LVL: 09 // SECTOR: 4-B</span>
        </div>

        <div className="tech-ui absolute bottom-24 right-12 text-right">
          <span className="text-white/40 text-[9px] font-mono tracking-tighter block mb-1">COORDINATES</span>
          <span className="text-white text-[10px] font-bold tracking-widest uppercase">34.0522° N, 118.2437° W</span>
        </div>
      </div>

      {/* Hero Section */}
      <section className="hero-section relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
        <div className="hero-content relative flex flex-col items-center z-10 text-center">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-[1px] bg-[#ff4500]" />
            <span className="text-[#ff4500] text-[10px] tracking-[0.5em] uppercase font-bold">Aerospace Grade</span>
            <div className="w-12 h-[1px] bg-[#ff4500]" />
          </div>
          <h1 className="text-white text-[12vw] font-black leading-none tracking-tighter mb-4 italic">
            DORIER<span className="text-[#ff4500]">.</span>R
          </h1>
          <p className="text-white/40 text-[10px] tracking-[0.6em] uppercase">
            Tactical Chronograph // 2025 Edition
          </p>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
          <span className="text-white/30 text-[9px] tracking-widest uppercase mb-2">Engage Scroll</span>
          <div className="w-[1px] h-16 bg-gradient-to-b from-white/0 via-[#ff4500] to-white/0" />
        </div>
      </section>

      {/* Feature Section 1: Titanium */}
      <section className="section-1 relative h-screen w-full flex items-center px-24">
        <div className="section-1-content max-w-md">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-[#ff4500] font-mono text-sm">01</span>
            <div className="h-[1px] w-8 bg-white/20" />
            <span className="text-white/40 text-[10px] tracking-widest uppercase font-bold">Material Science</span>
          </div>
          <h3 className="text-white text-5xl font-black mb-6 tracking-tighter italic uppercase">
            Titanium <br/>Exoskeleton
          </h3>
          <p className="text-white/50 text-sm leading-relaxed tracking-wide font-light border-l-2 border-[#ff4500] pl-6">
            Grade 5 Aerospace Titanium construction. Engineered to survive 100G impacts while maintaining a weight-to-strength ratio that defies physics.
          </p>

          <div className="mt-12 grid grid-cols-2 gap-8 border-t border-white/10 pt-8">
            <div>
              <span className="text-white/30 text-[9px] uppercase tracking-widest block mb-2">Hardness</span>
              <span className="text-white font-mono text-xl italic">9.5 MOHS</span>
            </div>
            <div>
              <span className="text-white/30 text-[9px] uppercase tracking-widest block mb-2">Density</span>
              <span className="text-white font-mono text-xl italic">4.5 G/CM³</span>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Section 2: Internal Detail */}
      <section className="section-2 relative h-screen w-full flex items-center justify-end px-24">
        <div className="section-2-content max-w-md text-right">
          <div className="flex items-center justify-end gap-3 mb-6">
            <span className="text-white/40 text-[10px] tracking-widest uppercase font-bold">Mechanical Integrity</span>
            <div className="h-[1px] w-8 bg-white/20" />
            <span className="text-[#ff4500] font-mono text-sm">02</span>
          </div>
          <h3 className="text-white text-5xl font-black mb-6 tracking-tighter italic uppercase">
            Skeleton <br/>Core
          </h3>
          <p className="text-white/50 text-sm leading-relaxed tracking-wide font-light border-r-2 border-[#ff4500] pr-6">
            Witness the heartbeat of precision. Our open-architecture movement features 347 hand-assembled components suspended in a vibration-dampening sapphire cradle.
          </p>
        </div>
      </section>

      {/* Specs Grid Section */}
      <section className="specs-section relative min-h-screen w-full py-32 px-12 bg-zinc-950/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto border border-white/10 p-12">
            <div className="flex justify-between items-end mb-16">
                <h3 className="text-white text-6xl font-black tracking-tighter italic">TECH SPECS</h3>
                <span className="text-[#ff4500] font-mono text-xs">MODEL: DR-01 // ALPHA</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                {[
                    { label: "Water Resistance", val: "200M / 20ATM" },
                    { label: "Movement", val: "Caliber D-1 // Auto" },
                    { label: "Power Reserve", val: "72 Hours" },
                    { label: "Luminescence", val: "Super-LumiNova" },
                    { label: "Glass", val: "Double Sapphire" },
                    { label: "Strap", val: "FKM Polymer" }
                ].map((spec, i) => (
                    <div key={i} className="spec-item border-b border-white/5 pb-6">
                        <span className="text-white/30 text-[9px] uppercase tracking-[0.3em] block mb-2">{spec.label}</span>
                        <span className="text-white text-lg font-bold tracking-tight italic uppercase">{spec.val}</span>
                    </div>
                ))}
            </div>

            <div className="mt-24 flex flex-col items-center">
                <button className="group relative px-12 py-5 bg-white text-black text-[10px] tracking-[0.5em] uppercase font-black hover:bg-[#ff4500] hover:text-white transition-all duration-500">
                    Pre-Order Now
                    <div className="absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-[#ff4500] group-hover:border-white transition-colors" />
                    <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-[#ff4500] group-hover:border-white transition-colors" />
                </button>
            </div>
        </div>
      </section>

      {/* Final Brand Section */}
      <section className="final-section h-screen w-full flex flex-col items-center justify-center">
        <h2 className="text-white/5 text-[20vw] font-black tracking-tighter italic select-none">DORIER</h2>
        <div className="final-text absolute flex flex-col items-center">
            <span className="text-[#ff4500] text-[10px] tracking-[1em] uppercase font-bold mb-4 animate-pulse">Establishing Connection</span>
            <p className="text-white/40 text-[9px] font-mono max-w-xs text-center leading-loose">
                {"// SYSTEM_BOOT_SEQUENCE_COMPLETE"} <br/>
                {"// ALL_MODULES_STABLE"} <br/>
                {"// READY_FOR_DEPLOYMENT"}
            </p>
        </div>
      </section>
    </div>
  );
};

export default Hero;
