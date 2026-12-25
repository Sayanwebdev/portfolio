"use client";

import { motion } from "framer-motion";
import { BlurFade } from "@/components/ui/blur-fade";
import { MagicCard } from "@/components/ui/magic-card";
import { BorderBeam } from "@/components/ui/border-beam";

interface SkillItem {
  name: string;
  level: number;
}

interface SkillCategory {
  title: string;
  subtitle: string;
  skills: SkillItem[];
  color: string;
}

const vlsiSkillCategories: SkillCategory[] = [
  {
    title: "EDA, RTL & FPGA Flow",
    subtitle: "Industry-standard front-end & full-custom design suites",
    skills: [
      { name: "Cadence Virtuoso (Schematic & Layout)", level: 85 },
      { name: "Synopsys EDA Tools", level: 80 },
      { name: "AMD Vivado (Xilinx) FPGA Flow", level: 80 },
      { name: "Verilog & SystemVerilog (RTL / Verification)", level: 85 },
    ],
    color: "from-cyan-500 to-blue-600",
  },
  {
    title: "Semiconductor Fabrication & TCAD",
    subtitle: "Cleanroom process steps & physical device simulation",
    skills: [
      { name: "Silvaco TCAD (Victory Process & DeckBuild)", level: 85 },
      { name: "Silvaco Victory Visual & Device Plots", level: 80 },
      { name: "Photolithography, Etching & Oxidation", level: 85 },
      { name: "Deposition, Diffusion, Ion Implantation & Epitaxy", level: 80 },
    ],
    color: "from-indigo-500 to-purple-600",
  },
  {
    title: "CMOS Design & Simulation",
    subtitle: "Transistor-level analog, device physics & waveform analysis",
    skills: [
      { name: "CMOS Inverter, PMOS/NMOS & Pull-Up/Down Layout", level: 85 },
      { name: "Icarus Verilog (iverilog) & GTKWave", level: 85 },
      { name: "MOSFET Operation, MOS C-V & PN/BJT Physics", level: 85 },
      { name: "MATLAB, Python & C/C++ Modeling", level: 85 },
    ],
    color: "from-emerald-500 to-teal-600",
  },
];

const devopsSkillCategories: SkillCategory[] = [
  {
    title: "Cloud & Infrastructure",
    subtitle: "Scalable compute, networking & Infrastructure as Code",
    skills: [
      { name: "Amazon Web Services (AWS)", level: 85 },
      { name: "Terraform (IaC)", level: 80 },
      { name: "Linux System Administration", level: 85 },
      { name: "Nginx / Reverse Proxies", level: 75 },
    ],
    color: "from-purple-500 to-pink-500",
  },
  {
    title: "Containers & Orchestration",
    subtitle: "Containerized workloads & production cluster delivery",
    skills: [
      { name: "Docker", level: 85 },
      { name: "Kubernetes (K8s)", level: 80 },
      { name: "Helm Charts", level: 70 },
      { name: "Cluster Networking", level: 75 },
    ],
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "CI/CD & Automation",
    subtitle: "Automated pipelines, GitOps & observability",
    skills: [
      { name: "GitHub Actions / Git", level: 90 },
      { name: "GitOps / ArgoCD", level: 75 },
      { name: "Bash & Python Automation", level: 85 },
      { name: "Prometheus & Grafana", level: 70 },
    ],
    color: "from-orange-500 to-yellow-500",
  },
];

const technologies = [
  "Cadence Virtuoso",
  "Synopsys Tools",
  "AMD Vivado",
  "Verilog",
  "SystemVerilog",
  "Silvaco Victory Process",
  "DeckBuild",
  "Victory Visual",
  "Icarus Verilog",
  "GTKWave",
  "CMOS Layout",
  "IC Fabrication",
  "Photolithography",
  "Ion Implantation",
  "Epitaxy",
  "MOSFET & MOS C-V",
  "MATLAB",
  "Python",
  "C / C++",
  "AWS",
  "Terraform",
  "Docker",
  "Kubernetes",
  "GitHub Actions",
  "ArgoCD",
  "Linux",
  "Bash",
];

function SkillCategoryGrid({
  categories,
  baseDelay,
}: {
  categories: SkillCategory[];
  baseDelay: number;
}) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
      {categories.map((category, categoryIndex) => (
        <BlurFade key={category.title} delay={baseDelay + categoryIndex * 0.1}>
          <MagicCard className="relative p-6 h-full bg-card">
            <h3
              className={`text-xl font-bold mb-1.5 bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}
            >
              {category.title}
            </h3>
            <p className="text-xs text-muted-foreground mb-5">{category.subtitle}</p>

            <div className="space-y-4">
              {category.skills.map((skill, skillIndex) => (
                <div key={skill.name} className="space-y-1.5">
                  <div className="flex justify-between gap-2 text-sm">
                    <span className="font-medium leading-snug">{skill.name}</span>
                    <span className="text-muted-foreground shrink-0">{skill.level}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <motion.div
                      className={`h-full rounded-full bg-gradient-to-r ${category.color}`}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 1,
                        delay: 0.35 + skillIndex * 0.08,
                        ease: "easeOut",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </MagicCard>
        </BlurFade>
      ))}
    </div>
  );
}

export function SkillsSection() {
  return (
    <section id="skills" className="py-12 sm:py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12 md:mb-16 space-y-3 sm:space-y-4">
          <BlurFade delay={0.1}>
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
              My Skills
            </span>
          </BlurFade>

          <BlurFade delay={0.2}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
              Technologies &amp;{" "}
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Expertise
              </span>
            </h2>
          </BlurFade>

          <BlurFade delay={0.3}>
            <p className="max-w-2xl mx-auto text-muted-foreground">
              Specializing in Analog &amp; Digital VLSI Design, Silvaco TCAD process modeling,
              and semiconductor fabrication workflows—paired with cloud infrastructure and DevOps automation.
            </p>
          </BlurFade>
        </div>

        {/* Primary Domain: VLSI, EDA & Semiconductor Fabrication */}
        <div className="space-y-4 mb-12">
          <BlurFade delay={0.35}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-cyan-500" />
                <h3 className="text-lg sm:text-xl font-semibold text-foreground">
                  VLSI Design, EDA &amp; Semiconductor Fabrication
                </h3>
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-500 border border-cyan-500/20">
                Primary Focus
              </span>
            </div>
          </BlurFade>

          <div className="relative rounded-2xl">
            <BorderBeam size={250} duration={12} delay={0} />
            <SkillCategoryGrid categories={vlsiSkillCategories} baseDelay={0.4} />
          </div>
        </div>

        {/* Secondary Domain: Cloud, DevOps & Automation */}
        <div className="space-y-4 mb-16">
          <BlurFade delay={0.55}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-purple-500" />
                <h3 className="text-lg sm:text-xl font-semibold text-foreground">
                  Cloud Infrastructure, DevOps &amp; Automation
                </h3>
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-purple-500/10 text-purple-500 border border-purple-500/20">
                Systems &amp; Cloud
              </span>
            </div>
          </BlurFade>

          <SkillCategoryGrid categories={devopsSkillCategories} baseDelay={0.6} />
        </div>

        {/* Technology Tags */}
        <BlurFade delay={0.7}>
          <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3">
            {technologies.map((tech, index) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: Math.min(0.4 + index * 0.025, 0.9) }}
                whileHover={{ scale: 1.05 }}
                className="px-4 py-2 rounded-full bg-muted text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
