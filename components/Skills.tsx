"use client"

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { JSX, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Code,
  Layout,
  GitBranch,
  GaugeCircle,
  Wrench,
  MessageSquare,
  CheckCircle,
  Lightbulb,
  Eye,
  Brain,
} from "lucide-react";

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  // Keep the set small and honest for an intern profile.
  const coreWeb = [
    { name: "HTML5 (semantic)", icon: <Layout className="h-5 w-5" /> },
    { name: "CSS3 (Flexbox/Grid)", icon: <Layout className="h-5 w-5" /> },
    { name: "JavaScript Basics", icon: <Code className="h-5 w-5" /> },
    { name: "Responsive Design", icon: <GaugeCircle className="h-5 w-5" /> },

  ];

  const learningNow = [
    { name: "React", icon: <Layout className="h-5 w-5" /> },
    { name: "Tailwind CSS", icon: <Layout className="h-5 w-5" /> },
    { name: "Git/GitHub", icon: <GitBranch className="h-5 w-5" /> },

  ];

  const toolsWorkflow = [
    { name: "VS Code", icon: <Wrench className="h-5 w-5" /> },
    { name: "npm / pnpm", icon: <Wrench className="h-5 w-5" /> },
    { name: "ESLint / Prettier", icon: <Wrench className="h-5 w-5" /> },
    { name: "Chrome DevTools", icon: <Wrench className="h-5 w-5" /> },
  ];

  const softSkills = [
    { name: "Communication", icon: <MessageSquare className="h-5 w-5" /> },
    { name: "Collaboration", icon: <CheckCircle className="h-5 w-5" /> },
    { name: "Problem Solving", icon: <Lightbulb className="h-5 w-5" /> },
    { name: "Attention to Detail", icon: <Eye className="h-5 w-5" /> },
    { name: "Growth Mindset", icon: <Brain className="h-5 w-5" /> },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.08 } },
  };

  const item = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  interface SectionProps {
    title: string;
    subtitle?: string;
    items: { name: string; icon: JSX.Element; }[];
  }

  const Section = ({ title, subtitle, items }: SectionProps) => (
    <div>
      <motion.h3
        className="text-xl font-semibold mb-2 text-center md:text-left"
        initial={{ opacity: 0, y: 16 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        transition={{ duration: 0.5 }}
      >
        {title}
      </motion.h3>
      {subtitle && (
        <motion.p
          className="text-sm text-muted-foreground mb-5 text-center md:text-left"
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.5, delay: 0.05 }}
        >
          {subtitle}
        </motion.p>
      )}
      <motion.div
        className="grid grid-cols-2 sm:grid-cols-2 gap-4"
        variants={container}
        initial="hidden"
        animate={isInView ? "show" : "hidden"}
      >
        {items.map((skill) => (
          <motion.div key={skill.name} variants={item}>
            <Card className="hover:border-jasmin/50 transition-colors h-full">
              <CardContent className="p-4 flex items-center gap-3">
                <div className="text-jasmin shrink-0">{skill.icon}</div>
                <span className="font-medium leading-tight">{skill.name}</span>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );

  return (
    <section id="skills" className="py-20 bg-secondary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold mb-4">Skills</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Building from fundamentals and leveling up with React & Next.js.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-10">
            <Section
              title="Core Web"
              subtitle="Foundational skills I use in small projects and practice tasks."
              items={coreWeb}
            />
            <Section
              title="Learning Now"
              subtitle="Technologies I’m actively studying and applying to mini‑projects."
              items={learningNow}
            />
          </div>

          <div className="space-y-10">
            <Section
              title="Tools & Workflow"
              subtitle="Editor, packages, and practices for clean, consistent code."
              items={toolsWorkflow}
            />
            <Section
              title="Soft Skills"
              subtitle="How I work with people and approach problems."
              items={softSkills}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
