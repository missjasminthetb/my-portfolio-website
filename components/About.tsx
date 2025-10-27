"use client"

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function About() {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section id="about" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          className="max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl font-bold text-center mb-8">About Me</h2>

          <div className="space-y-6 text-lg text-muted-foreground">
            <p>
              Aspiring Front‑End Developer focused on mastering the fundamentals—
              <span className="font-medium text-foreground"> semantic HTML</span>,
              <span className="font-medium text-foreground"> modern CSS</span>, and
              <span className="font-medium text-foreground"> JavaScript</span>—while learning
              <span className="font-medium text-foreground"> React/Next.js</span> and component‑driven UI patterns.
            </p>

            <p>
              I’m coachable, curious, and deliberate: I ask good questions, turn feedback into quick
              improvements, and care about clean structure, accessibility, and performance. I enjoy
              turning designs into reusable components, handling loading/error states, and polishing
              the details that make interfaces feel effortless.
            </p>

            <p>
              I’m seeking a Front‑End Internship where I can contribute to real tasks, learn best
              practices from code reviews and pairing, and grow into a dependable team member who
              ships consistently.
            </p>

            <div className="pt-2">
              <h3 className="text-base font-semibold text-foreground mb-3">Currently learning</h3>
              <ul className="flex flex-wrap gap-2">
                {["React", "Next.js", "Tailwind CSS", "Git/GitHub", "Accessibility", "Responsive Design"].map((item) => (
                  <li
                    key={item}
                    className="text-sm rounded-full border px-3 py-1 bg-card text-card-foreground"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-base font-semibold text-foreground mb-3">What I value</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>Readable, maintainable code and consistent components</li>
                <li>Accessibility by default (semantic HTML, keyboard focus, contrast)</li>
                <li>Performance-minded builds and responsive layouts</li>
                <li>Clear communication, feedback loops, and steady iteration</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
