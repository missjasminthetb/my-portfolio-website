"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const experiences = [
    {
      title: "Front-End Developer (Intern) — Innovations & Research",
      company: "Ecobank Nigeria",
      period: "05.2025 – Present",
      location: "Lagos, Nigeria",
      responsibilities: [
        "Contributed to React-based internal apps (NRBVN Platform, Card Notification App, FAS, Critical Action Buzzer).",
        "Built and refined UI with React + Tailwind; improved responsiveness and accessibility across platforms.",
        "Collaborated in agile team: Git-based workflow, code reviews, and sprint planning.",
      ],
    },
    {
      title: "Front-End Developer Intern",
      company: "Touch and Pay Ltd",
      period: "01.2023 – 06.2023",
      location: "Lagos, Nigeria",
      responsibilities: [
        "Designed and implemented responsive interfaces; upheld UI/UX consistency across devices.",
        "Debugged and optimized React components for performance and maintainability.",
        "Integrated APIs with front-end components in collaboration with backend engineers.",
      ],
    },
    {
      title: "Accounts & Administrative Assistant",
      company: "Easyshop Easycook Services Ltd",
      period: "2017 – 2022",
      location: "Lagos, Nigeria",
      responsibilities: [
        "Managed daily financial transactions and records using Tally Accounting Software.",
        "Streamlined documentation, payroll, and vendor management to improve efficiency.",
        "Supported data management, reporting, and administrative coordination for operations.",
      ],
    },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.2 } },
  } as const;

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  } as const;

  return (
    <section id="experience" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold mb-4">Professional Experience</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Intern-level delivery across banking and tech, with measurable UI and workflow impact.
          </p>
        </motion.div>

        <motion.div
          className="space-y-8"
          variants={container}
          initial="hidden"
          animate={isInView ? "show" : "hidden"}
        >
          {experiences.map((exp, index) => (
            <motion.div key={`${exp.title}-${index}`} variants={item}>
              <Card className="overflow-hidden border-l-4 border-l-jasmin">
                <CardHeader className="pb-2">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                    <div>
                      <CardTitle className="text-xl">{exp.title}</CardTitle>
                      <p className="text-jasmin font-medium">{exp.company}</p>
                    </div>
                    <div className="flex flex-col sm:items-end">
                      <Badge variant="outline" className="mb-1 sm:ml-auto w-fit">{exp.period}</Badge>
                      <span className="text-sm text-muted-foreground">{exp.location}</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                    {exp.responsibilities.map((resp, i) => (
                      <li key={i}>{resp}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
