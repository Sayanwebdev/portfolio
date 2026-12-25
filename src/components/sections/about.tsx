"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { User, GraduationCap, Award, Heart, GitBranch, Cloud, Cpu, Terminal } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { MagicCard } from "@/components/ui/magic-card";
import { TextAnimate } from "@/components/ui/text-animate";

const tabs = [
  { id: "bio", label: "About Me", icon: User },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "certifications", label: "Certifications", icon: Award },
  { id: "hobbies", label: "Hobbies", icon: Heart },
];

const highlights = [
  {
    icon: Cpu,
    title: "VLSI & IC Fabrication",
    description: "Designing integrated circuits and researching IC fabrication methodologies",
  },
  {
    icon: GitBranch,
    title: "CI/CD Pipelines",
    description: "Automating testing and build workflows with GitHub Actions",
  },
  {
    icon: Cloud,
    title: "Infrastructure as Code",
    description: "Declarative cloud provisioning using Terraform",
  },
  {
    icon: Terminal,
    title: "Automation Scripting",
    description: "Writing robust automation scripts in Bash & Python",
  },
];

const academics = [
  {
    degree: "M.Tech in VLSI & Microelectronics",
    institution: "Department of VLSI & Microelectronics",
    status: "ongoing",
    details: "Currently pursuing M.Tech focusing on VLSI design, IC fabrication, microelectronics technology, and semiconductor device engineering.",
    icon: "🔬",
  },
  {
    degree: "B.Tech in ECE",
    institution: "Dr. B. C. Roy Engineering College, Durgapur",
    status: "completed",
    details: "Completed undergraduate degree in Electronics & Communication Engineering with focus on core electronics, digital systems, and automation.",
    icon: "🎓",
  },
  {
    degree: "Higher Secondary Education (HSC)",
    institution: "Maliara R. N. High School",
    status: "completed",
    details: "Completed secondary education in Science stream with mathematics and physics concentration.",
    icon: "📚",
  },
  {
    degree: "Secondary Education (SSC)",
    institution: "Nityanandapur High School",
    status: "completed",
    details: "Foundational secondary education with standard sciences.",
    icon: "🏫",
  },
];

const certifications = [
  {
    id: 1,
    title: "AI Tools and ChatGPT Workshop",
    issuer: "be10x",
    date: "Dec 8, 2024",
    description: "Successfully completed the AI Tools and ChatGPT Workshop. Gained skills to create presentations, analyze data, and write/debug code using AI.",
    image: "/6.jpg",
  },
  {
    id: 2,
    title: "MATLAB Programming Add-On Course",
    issuer: "Dr. B. C. Roy Engineering College (ECE Dept)",
    date: "2024",
    description: "Completed the official Add-On Course on MATLAB Programming, highlighting skills in computational analysis and engineering problem solving.",
    image: "/7.jpg",
  },
  {
    id: 3,
    title: "Power BI Workshop",
    issuer: "OfficeMaster",
    date: "Aug 17, 2025",
    description: "Successfully completed the Power BI Workshop, focusing on creating AI-powered interactive business intelligence dashboards.",
    image: "/10.jpg",
  },
];

const hobbies = [
  { name: "Self-Hosting", icon: "🌐", desc: "Running a local home-lab server, managing DNS, and hosting containerized services" },
  { name: "Linux Customization", icon: "🐧", desc: "Configuring dotfiles, kernel parameters, and writing custom shell scripts" },
  { name: "Coding Challenges", icon: "💻", desc: "Solving automation scripting algorithms and debugging server issues" },
  { name: "Photography", icon: "📸", desc: "Capturing details, precision, and perspective edits" },
];

export function AboutSection() {
  const [activeTab, setActiveTab] = useState("bio");
  const [selectedCert, setSelectedCert] = useState<string | null>(null);

  return (
    <section id="about" className="py-20 sm:py-24 bg-muted/30 relative overflow-hidden">
      {/* Decorative Gradients */}
      <div className="absolute top-1/4 left-0 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 relative">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Side: Photo Column (Span 4) */}
          <div className="lg:col-span-4 w-full flex flex-col items-center">
            <BlurFade delay={0.1}>
              <div className="relative w-full max-w-md mx-auto">
                {/* Decorative Glow behind the card */}
                <div className="absolute -top-4 -left-4 w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full blur-3xl opacity-20" />
                <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full blur-3xl opacity-20" />

                {/* Profile & Cover Card */}
                <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-xl transition-all duration-300 hover:shadow-2xl hover:border-primary/20">
                  {/* Cover Photo */}
                  <div className="relative aspect-[3/1] w-full bg-muted overflow-hidden">
                    <Image
                      src="/cover-vlsi.jpeg"
                      alt="Sayan Mondal Cover"
                      fill
                      priority
                      className="object-cover object-center transition-transform duration-700 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card/60 via-transparent to-transparent" />
                  </div>

                  {/* Profile Photo Wrapper */}
                  <div className="relative flex justify-center">
                    <div className="relative -mt-12 sm:-mt-14 w-28 h-28 sm:w-32 sm:h-32 rounded-full border-4 border-card overflow-hidden shadow-lg bg-card group">
                      <Image
                        src="/profile-pic.jpeg"
                        alt="Sayan Mondal Profile"
                        fill
                        priority
                        className="object-cover object-center transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="px-6 pb-6 pt-4 text-center">
                    <h3 className="text-2xl font-bold text-foreground">Sayan Mondal</h3>
                    <p className="text-sm font-medium text-primary mt-1">M.Tech Scholar | VLSI & Microelectronics</p>
                    <p className="text-xs text-muted-foreground mt-2 px-4 leading-relaxed">
                      Completed B.Tech and currently pursuing M.Tech in VLSI & Microelectronics. Specializing in IC Fabrication, VLSI Design, and Cloud/DevOps.
                    </p>

                    {/* Quick Stats/Badges */}
                    <div className="flex justify-center gap-3 mt-4 pt-4 border-t border-border/50">
                      <span className="text-[11px] font-semibold uppercase tracking-wider px-2 py-1 rounded bg-purple-500/10 text-purple-500 border border-purple-500/20">
                        VLSI
                      </span>
                      <span className="text-[11px] font-semibold uppercase tracking-wider px-2 py-1 rounded bg-blue-500/10 text-blue-500 border border-blue-500/20">
                        IC Fab
                      </span>
                      <span className="text-[11px] font-semibold uppercase tracking-wider px-2 py-1 rounded bg-pink-500/10 text-pink-500 border border-pink-500/20">
                        DevOps
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </BlurFade>
          </div>

          {/* Right Side: Consolidated Tabs Content Column (Span 8) */}
          <div className="lg:col-span-8 space-y-6 sm:space-y-8 w-full">
            <div className="space-y-4">
              <BlurFade delay={0.2}>
                <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
                  My Profile
                </span>
              </BlurFade>

              <BlurFade delay={0.3}>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
                  Sayan{" "}
                  <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    Mondal
                  </span>
                </h2>
              </BlurFade>
            </div>

            {/* Custom Interactive Tab Controls */}
            <BlurFade delay={0.4}>
              <div className="bg-muted/60 backdrop-blur-md rounded-xl p-1.5 flex flex-wrap sm:flex-nowrap gap-1 border border-border/40 max-w-2xl w-full">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`relative flex items-center justify-center gap-2 flex-1 py-2.5 px-3 rounded-lg text-sm font-medium transition-all duration-300 select-none cursor-pointer ${
                        isActive
                          ? "text-primary-foreground font-semibold"
                          : "text-muted-foreground hover:text-foreground hover:bg-muted/40"
                      }`}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="active-profile-tab"
                          className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg -z-10 shadow-md"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                      <Icon className="h-4 w-4" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </BlurFade>

            {/* Dynamic Content Container */}
            <div className="relative min-h-[350px] w-full">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="w-full"
                >
                  {activeTab === "bio" && (
                    <div className="space-y-6">
                      <div className="space-y-4 text-muted-foreground leading-relaxed">
                        <TextAnimate
                          animation="blurInUp"
                          by="word"
                          className="text-lg"
                        >
                          Having completed my B.Tech in Electronics and Communication Engineering (ECE), I am currently pursuing my M.Tech in the Department of VLSI & Microelectronics. My current core focus and research center on IC Fabrication, VLSI Design, semiconductor devices, and microelectronics technology.
                        </TextAnimate>
                        <p>
                          Alongside my specialization in microelectronics and IC fabrication, I maintain active project work in cloud infrastructure automation, CI/CD deployment pipelines (ArgoCD & Kubernetes), Infrastructure as Code (Terraform), and full-stack software development.
                        </p>
                      </div>

                      {/* Highlights Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                        {highlights.map((item) => {
                          const Icon = item.icon;
                          return (
                            <MagicCard key={item.title} className="p-4 bg-card/50 border border-border/30 hover:border-primary/30 transition-all duration-300">
                              <div className="flex items-start gap-4">
                                <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
                                  <Icon className="h-5 w-5" />
                                </div>
                                <div>
                                  <h4 className="font-semibold text-foreground">{item.title}</h4>
                                  <p className="text-sm text-muted-foreground mt-0.5">{item.description}</p>
                                </div>
                              </div>
                            </MagicCard>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {activeTab === "education" && (
                    <div className="relative pl-6 border-l border-border/80 space-y-8 py-2">
                      {academics.map((item, index) => (
                        <div key={index} className="relative group">
                          {/* Timeline Dot */}
                          <div className="absolute -left-[31px] top-1 h-4 w-4 rounded-full border-2 border-primary bg-background group-hover:bg-primary transition-all duration-300" />
                          
                          <div className="space-y-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-xl">{item.icon}</span>
                              <h4 className="text-lg font-bold text-foreground">{item.degree}</h4>
                              {item.status === "ongoing" ? (
                                <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-primary/10 text-primary border border-primary/20">
                                  Ongoing
                                </span>
                              ) : (
                                <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                                  Completed
                                </span>
                              )}
                            </div>
                            <p className="text-sm font-medium text-muted-foreground">{item.institution}</p>
                            <p className="text-sm text-muted-foreground/80 leading-relaxed max-w-2xl">{item.details}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === "certifications" && (
                    <div className="flex overflow-x-auto md:grid md:grid-cols-3 gap-6 snap-x snap-mandatory no-scrollbar pb-4 -mx-4 px-4 md:mx-0 md:px-0">
                      {certifications.map((cert) => (
                        <div key={cert.id} className="snap-start flex-shrink-0 w-[82vw] sm:w-[280px] md:w-auto h-full">
                          <MagicCard className="p-5 bg-card/40 border border-border/30 hover:border-primary/20 transition-all duration-300 flex flex-col justify-between h-full relative group">
                            <div className="space-y-4">
                              {/* Top Icon & Verified Badge */}
                              <div className="flex items-center justify-between">
                                <div className="p-2.5 rounded-xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 text-primary border border-primary/10">
                                  <Award className="h-5 w-5" />
                                </div>
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                  Active
                                </span>
                              </div>

                              {/* Title, Issuer & Date */}
                              <div className="space-y-1">
                                <h4 className="font-bold text-base text-foreground leading-snug group-hover:text-primary transition-colors duration-300">
                                  {cert.title}
                                </h4>
                                <div className="text-xs text-muted-foreground font-medium">
                                  {cert.issuer} • <span className="text-muted-foreground/75">{cert.date}</span>
                                </div>
                              </div>

                              <p className="text-xs text-muted-foreground/95 leading-relaxed line-clamp-3">
                                {cert.description}
                              </p>
                            </div>

                            {/* Action Link */}
                            <div className="pt-4 border-t border-border/30 mt-4 flex items-center justify-between">
                              <button
                                onClick={() => setSelectedCert(cert.image)}
                                className="text-xs font-semibold text-primary hover:underline flex items-center gap-1 cursor-pointer"
                              >
                                View Certificate ↗
                              </button>
                            </div>
                          </MagicCard>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === "hobbies" && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {hobbies.map((hobby, index) => (
                        <MagicCard key={index} className="p-4 bg-card/40 border border-border/30 hover:border-primary/20 transition-all duration-300">
                          <div className="flex items-center gap-4">
                            <div className="text-3xl p-3 bg-muted/50 rounded-xl flex-shrink-0 select-none">
                              {hobby.icon}
                            </div>
                            <div>
                              <h4 className="font-bold text-foreground">{hobby.name}</h4>
                              <p className="text-sm text-muted-foreground mt-0.5">{hobby.desc}</p>
                            </div>
                          </div>
                        </MagicCard>
                      ))}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal Overlay for Certifications */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 cursor-zoom-out select-none"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative max-w-3xl w-full max-h-[80vh] aspect-[4/3] overflow-hidden rounded-xl border border-white/10 shadow-2xl bg-slate-950"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={selectedCert}
                alt="Certificate View"
                fill
                sizes="(max-width: 768px) 100vw, 80vw"
                className="object-contain p-2"
                priority
              />
              <button
                onClick={() => setSelectedCert(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white border border-white/20 transition-all select-none cursor-pointer w-9 h-9 flex items-center justify-center font-bold"
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
