import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "@studio-freight/lenis";
import SplitType from "split-type";

import LiquidChrome from "./components/three/LiquidChrome";
import Cursor from "./components/ui/Cursor";
import Navbar from "./components/ui/Navbar";
import Hero from "./components/sections/Hero";
import Marquee from "./components/sections/Marquee";
import Manifesto from "./components/sections/Manifesto";
import Collection from "./components/sections/Collection";
import Playground from "./components/sections/Playground";
import FAQ from "./components/sections/FAQ";
import Footer from "./components/ui/Footer";

gsap.registerPlugin(ScrollTrigger);

const App = () => {
  const containerRef = useRef(null);
  const manifestoRef = useRef(null);

  useLayoutEffect(() => {
    // 1. Lenis Smooth Scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
    });
    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);

    const ctx = gsap.context(() => {
      // 2. Hero Animations
      const title = new SplitType(".hero-title", { types: "chars" });
      gsap.from(title.chars, {
        yPercent: 120,
        stagger: 0.03,
        duration: 1,
        ease: "circ.out",
        delay: 0.2,
      });

      gsap.to(".parallax-fast", {
        yPercent: -150,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-section",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(".parallax-slow", {
        yPercent: -50,
        rotation: 180,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-section",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // 3. Manifesto Horizontal Scroll
      if (manifestoRef.current) {
        let sections = gsap.utils.toArray(".manifesto-panel");
        gsap.to(sections, {
          xPercent: -100 * (sections.length - 1),
          ease: "none",
          scrollTrigger: {
            trigger: manifestoRef.current,
            pin: true,
            scrub: 1,
            snap: 1 / (sections.length - 1),
            end: () => "+=" + manifestoRef.current.offsetWidth,
          },
        });
      }

      // 4. Collection Cards
      gsap.utils.toArray(".brutal-card").forEach((card) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: "top bottom-=100",
            toggleActions: "play none none reverse",
          },
          y: 100,
          opacity: 0,
          duration: 0.8,
          ease: "power4.out",
        });
      });

      // 5. Marquee
      gsap.to(".marquee-inner", {
        xPercent: -50,
        ease: "none",
        scrollTrigger: {
          trigger: "body",
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
        },
      });
    }, containerRef);

    return () => {
      ctx.revert();
      lenis.destroy();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="bg-[#FFFDF5] text-black font-sans min-h-screen overflow-x-hidden selection:bg-[#FF3333] selection:text-white"
    >
      <Cursor />
      <LiquidChrome />
      <Navbar />

      <main className="relative z-10 pb-32">
        <Hero />
        <Marquee />
        <Manifesto ref={manifestoRef} />
        <Collection />
        <Playground />
        <FAQ />
        <Footer />
      </main>
    </div>
  );
};

export default App;
