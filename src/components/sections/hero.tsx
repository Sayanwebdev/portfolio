"use client";

import { useMemo, useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail, Download, ChevronDown, Briefcase, Microchip, Terminal } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BlurFade } from "@/components/ui/blur-fade";
import { Particles } from "@/components/ui/particles";
import { TypingAnimation } from "@/components/ui/typing-animation";
import { useTheme } from "next-themes";

const socialLinks = [
  { href: "https://github.com/Sayanwebdev", icon: Github, label: "GitHub" },
  { href: "https://linkedin.com/in/sayan-mondal-746255314", icon: Linkedin, label: "LinkedIn" },
  { href: "mailto:mail@smops.in", icon: Mail, label: "Email" },
];

export function HeroSection() {
  const { resolvedTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  
  const particleColor = useMemo(() => {
    return resolvedTheme === "dark" ? "#ffffff" : "#000000";
  }, [resolvedTheme]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Particles Background */}
      <Particles
        className="absolute inset-0 -z-10"
        quantity={80}
        color={particleColor}
        ease={80}
        refresh
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-background/50 to-background" />

      <div className="container mx-auto px-4 py-20">
        <div className="flex flex-col items-center text-center space-y-8">
          {/* Greeting */}
          <BlurFade delay={0.1}>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted text-sm font-medium">
              <span className="animate-wave">👋</span> Hello, I&apos;m
            </span>
          </BlurFade>

          {/* Name */}
          <BlurFade delay={0.2}>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold">
              <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
                Sayan Mondal
              </span>
            </h1>
          </BlurFade>

          {/* Typing Animation */}
          <BlurFade delay={0.3}>
            <div className="h-12 flex items-center">
              <span className="text-xl md:text-2xl text-muted-foreground">
                I&apos;m a{" "}
              </span>
              <TypingAnimation
                words={[
                  "VLSI Design Engineer",
                  "Microelectronics & IC Fab Scholar",
                  "Analog & Digital IC Designer",
                  "DevOps & Cloud Engineer",
                  "Automation Specialist",
                ]}
                className="text-xl md:text-2xl font-semibold text-primary ml-2"
                duration={100}
                delay={0}
                loop
              />
            </div>
          </BlurFade>

          {/* Description */}
          <BlurFade delay={0.4}>
            <p className="max-w-2xl text-lg text-muted-foreground">
              M.Tech Scholar in VLSI & Microelectronics (Completed B.Tech in ECE). Focused on IC Fabrication, VLSI Design, Cloud Infrastructure, and Software Automation.
            </p>
          </BlurFade>

          {/* CTA Buttons */}
          <BlurFade delay={0.5}>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="relative" ref={dropdownRef}>
                <Button
                  onClick={() => setIsOpen(!isOpen)}
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-medium shadow-lg hover:shadow-blue-500/20 transition-all duration-300 cursor-pointer"
                >
                  <Download className="mr-2 h-4 w-4" />
                  Download Resume
                  <ChevronDown className={`ml-1 h-4 w-4 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                </Button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute left-1/2 -translate-x-1/2 mt-2 w-72 sm:w-80 rounded-xl border border-border bg-popover p-2.5 text-popover-foreground shadow-xl z-50 focus:outline-none"
                    >
                      {/* Section 1: Primary Resume */}
                      <div className="px-2.5 pt-1 pb-1.5 flex items-center justify-between">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                          Primary Resume
                        </span>
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                          Recommended
                        </span>
                      </div>

                      <a
                        href="/Vlsi_rasume.pdf"
                        download="Sayan_Mondal_VLSI_Resume.pdf"
                        onClick={() => setIsOpen(false)}
                        className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium bg-primary/5 border border-primary/20 hover:bg-primary/10 hover:border-primary/40 transition-colors group"
                      >
                        <div className="flex items-center justify-center w-9 h-9 rounded-md bg-gradient-to-br from-cyan-500/20 to-blue-600/20 text-cyan-500 group-hover:from-cyan-500 group-hover:to-blue-600 group-hover:text-white transition-colors shrink-0">
                          <Microchip className="h-4 w-4" />
                        </div>
                        <div className="flex flex-col text-left">
                          <span className="font-semibold text-foreground">VLSI &amp; Microelectronics</span>
                          <span className="text-[11px] text-muted-foreground font-normal">
                            Analog/Digital VLSI, Cadence, Synopsys, Vivado &amp; TCAD
                          </span>
                        </div>
                      </a>

                      {/* Section 2: Secondary Resumes */}
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground px-2.5 pt-3 pb-1.5 mt-2 border-t border-border/50">
                        Secondary Resumes
                      </div>

                      <div className="space-y-1">
                        <a
                          href="/devops_resume.pdf"
                          download="Sayan_Mondal_DevOps_Resume.pdf"
                          onClick={() => setIsOpen(false)}
                          className="flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors group"
                        >
                          <div className="flex items-center justify-center w-8 h-8 rounded-md bg-purple-500/10 text-purple-500 group-hover:bg-purple-500 group-hover:text-white transition-colors shrink-0">
                            <Terminal className="h-4 w-4" />
                          </div>
                          <div className="flex flex-col text-left">
                            <span className="font-semibold text-foreground">DevOps Resume</span>
                            <span className="text-[11px] text-muted-foreground font-normal">For SRE, DevOps &amp; Cloud roles</span>
                          </div>
                        </a>

                        <a
                          href="/Sayan's_resume.pdf"
                          download="Sayan_Mondal_General_Resume.pdf"
                          onClick={() => setIsOpen(false)}
                          className="flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors group"
                        >
                          <div className="flex items-center justify-center w-8 h-8 rounded-md bg-blue-500/10 text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-colors shrink-0">
                            <Briefcase className="h-4 w-4" />
                          </div>
                          <div className="flex flex-col text-left">
                            <span className="font-semibold text-foreground">General Resume</span>
                            <span className="text-[11px] text-muted-foreground font-normal">For general developer roles</span>
                          </div>
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <Button
                asChild
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
              >
                <Link href="#contact">
                  <Mail className="mr-2 h-4 w-4" />
                  Get In Touch
                </Link>
              </Button>
            </div>
          </BlurFade>

          {/* Social Links */}
          <BlurFade delay={0.6}>
            <div className="flex gap-4 pt-4">
              {socialLinks.map((social) => (
                <motion.div
                  key={social.label}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-colors"
                    aria-label={social.label}
                  >
                    <social.icon className="h-5 w-5 text-foreground" />
                    <span className="sr-only">{social.label}</span>
                  </Link>
                </motion.div>
              ))}
            </div>
          </BlurFade>

          {/* Scroll Indicator */}
          <BlurFade delay={0.7}>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="absolute bottom-4"
            >
              <Link href="#about" className="text-muted-foreground hover:text-foreground">
                <ArrowDown className="h-6 w-6" />
              </Link>
            </motion.div>
          </BlurFade>
        </div>
      </div>

      <style jsx>{`
        @keyframes wave {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(20deg); }
          75% { transform: rotate(-20deg); }
        }
        .animate-wave {
          display: inline-block;
          animation: wave 1s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
