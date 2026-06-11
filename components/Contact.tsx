"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FaCheck, FaEnvelope, FaLocationDot } from "react-icons/fa6";
import Reveal from "@/components/ui/Reveal";
import TiltCard from "@/components/ui/TiltCard";
import { profile } from "@/lib/data";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" className="section">
      <Reveal className="text-center">
        <p className="eyebrow">Get In Touch</p>
        <h2 className="section-title">Let&apos;s Work Together</h2>
      </Reveal>

      <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.4fr]">
        <Reveal direction="left" className="space-y-6">
          <p className="leading-relaxed text-muted">
            Have a project in mind, an opportunity to collaborate, or just want to say hi?
            I&apos;d love to hear from you.
          </p>
          <div className="glass-card flex items-center gap-4 p-5">
            <div className="badge-icon h-12 w-12 text-lg">
              <FaEnvelope />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-muted">Email</p>
              <p className="font-semibold">{profile.email}</p>
            </div>
          </div>
          <div className="glass-card flex items-center gap-4 p-5">
            <div className="badge-icon h-12 w-12 text-lg">
              <FaLocationDot />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-muted">Location</p>
              <p className="font-semibold">{profile.location}</p>
            </div>
          </div>
        </Reveal>

        <Reveal direction="right" delay={0.1}>
          <TiltCard intensity={4}>
            <div className="glass-card p-8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center gap-4 py-12 text-center"
                >
                  <div className="badge-icon">
                    <FaCheck />
                  </div>
                  <h3 className="text-xl font-bold">Message Sent!</h3>
                  <p className="text-muted">
                    Thanks for reaching out. I&apos;ll get back to you soon.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <input className="input" type="text" placeholder="Your Name" required />
                    <input className="input" type="email" placeholder="Your Email" required />
                  </div>
                  <input className="input w-full" type="text" placeholder="Subject" required />
                  <textarea
                    className="input w-full"
                    rows={5}
                    placeholder="Your Message"
                    required
                  />
                  <button type="submit" className="btn-primary w-full justify-center sm:w-auto">
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </TiltCard>
        </Reveal>
      </div>
    </section>
  );
}
