"use client";

import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";

import { useEffect, useRef, useState } from "react";

export default function HeroScroll() {
  const [mounted, setMounted] = useState(false);
  const hasReset = useRef(false);

  useEffect(() => {
    if (hasReset.current) return;
    hasReset.current = true;

    // stop browser restoring scroll position
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }

    requestAnimationFrame(() => {
      window.scrollTo(0, 0);
    });
  }, []);

  /* =========================
     SAFE MOUNT
  ========================= */
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setMounted(true);
    });

    return () => cancelAnimationFrame(id);
  }, []);


  const { scrollYProgress } = useScroll({
    offset: ["start start", "end start"],
  });

  /* =========================
     MOTIONS
  ========================= */
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 120]);

  const heroOpacity = useTransform(scrollYProgress, [0, 0.18], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.18], [0, -60]);

  const phase2Opacity = useTransform(scrollYProgress, [0.18, 0.38], [0, 1]);
  const phase2Y = useTransform(scrollYProgress, [0.18, 0.38], [80, 0]);
  const phase2Scale = useTransform(scrollYProgress, [0.18, 0.38], [0.95, 1]);

  const phase3Opacity = useTransform(scrollYProgress, [0.5, 0.75], [0, 1]);
  const phase3Y = useTransform(scrollYProgress, [0.5, 0.75], [80, 0]);
  const phase3Scale = useTransform(scrollYProgress, [0.5, 0.75], [0.9, 1]);

  if (!mounted) {
    return <section className="hero-wrapper" />;
  }

  return (
    <section className="hero-wrapper">

      <motion.div
        className="hero-background"
        style={{ scale: bgScale, y: bgY }}
      />

      <div className="hero-overlay" />

      {/* HERO */}
        <motion.div
        className="hero-content"
        style={{
            opacity: heroOpacity,
            y: heroY,
        }}
        >
        {/* TAG */}
        <motion.span
            className="hero-tag"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
            duration: 0.8,
            ease: "easeOut",
            }}
        >
            AI-Powered Search
        </motion.span>

        <motion.h1
            initial={{ opacity: 0, y: 60, scale: 0.98, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            transition={{
            duration: 1.1,
            ease: [0.22, 1, 0.36, 1],
            delay: 0.15,
            }}

            style={{
            willChange: "transform",
            }}
        >
            Search the future <br />
            through intelligent experiences
        </motion.h1>

        {/* PARAGRAPH */}
        <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
            duration: 0.9,
            delay: 0.3,
            ease: "easeOut",
            }}
        >
            A Zapli-powered search interface blending motion, intelligence,
            and real-time discovery.
        </motion.p>
        </motion.div>

      <motion.div
        className="hero-phase phase-two"
        style={{
          opacity: phase2Opacity,
          y: phase2Y,
          scale: phase2Scale,
        }}
      >
        <div className="phase-card">
          <h2>Built for the AI Era</h2>
          <p>Fluid interactions and motion-driven discovery.</p>
        </div>

        <div className="floating-orb orb-one" />
        <div className="floating-orb orb-two" />
      </motion.div>

      <motion.div
        className="hero-phase phase-three"
        style={{
          opacity: phase3Opacity,
          y: phase3Y,
          scale: phase3Scale,
        }}
      >
        <div className="search-preview">
          <div className="preview-bar" />
          <div className="preview-lines">
            <span />
            <span />
            <span />
          </div>
        </div>

        <h2>
          Turning information into super intelligent conversations
        </h2>
      </motion.div>

    </section>
  );
}