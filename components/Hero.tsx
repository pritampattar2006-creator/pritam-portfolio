"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { motion } from "framer-motion";
import { FaArrowDown, FaEnvelope } from "react-icons/fa6";
import { profile, socials } from "@/lib/data";
import { useTypewriter } from "@/lib/useTypewriter";
import TiltCard from "@/components/ui/TiltCard";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
});

export default function Hero() {
  const role = useTypewriter(profile.taglines);

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-28">
      <div className="orb orb-cyan" />
      <div className="orb orb-purple" />
      <HeroScene />

      <div className="section relative z-10 grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow">Hello, I&apos;m</p>
          <h1 className="mt-3 text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            {profile.name}
          </h1>
          <div className="mt-4 h-10 text-xl font-semibold text-accent sm:text-2xl">
            {role}
            <span className="animate-pulse">|</span>
          </div>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {profile.bio}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a href="#projects" className="btn-primary">
              View Projects
            </a>
            <a href="#contact" className="btn-outline">
              <FaEnvelope /> Get in Touch
            </a>
          </div>

          <div className="mt-10 flex items-center gap-4">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="social-dot"
                aria-label={social.name}
              >
                <social.icon />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto aspect-square w-full max-w-xs sm:max-w-sm lg:max-w-md"
        >
          <div
            className="absolute -inset-6 rounded-[2.5rem] opacity-60 blur-2xl"
            style={{ background: "linear-gradient(135deg, var(--accent), var(--accent-2))" }}
          />
          <TiltCard className="h-full w-full" intensity={14}>
            <div className="glass-card h-full w-full overflow-hidden p-3">
              <div className="relative h-full w-full overflow-hidden rounded-2xl">
                <Image
                  src={profile.avatar}
                  alt={profile.name}
                  fill
                  sizes="(max-width: 1024px) 60vw, 24rem"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </TiltCard>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        className="absolute bottom-10 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-[0.3em] text-muted sm:flex"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        Scroll
        <FaArrowDown />
      </motion.a>
    </section>
  );
}
