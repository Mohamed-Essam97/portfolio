"use client"

import { motion } from "framer-motion"

const skillCategories = [
  {
    category: "Languages & Frameworks",
    skills: ["Flutter", "Dart", "JavaScript", "TypeScript", "ReactJS", "HTML", "CSS"],
  },
  {
    category: "Mobile Development",
    skills: ["Android", "iOS", "Push Notifications", "Payments", "Maps", "Firebase"],
  },
  {
    category: "State Management",
    skills: ["GetX", "Bloc Cubit", "Redux", "Provider"],
  },
  {
    category: "Architecture & Tools",
    skills: [
      "Clean Architecture",
      "Design Patterns",
      "WebSockets",
      "CI/CD",
      "Git",
      "Jira",
      "Figma",
      "Adobe XD",
      "Sentry",
      "Flutter Flavors",
    ],
  },
]

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  }

  return (
    <section id="skills" className="py-20 px-4 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-bold mb-12">
            My <span className="text-primary">Skills</span>
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-8">
            {skillCategories.map((category, index) => (
              <motion.div key={index} variants={itemVariants} className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-2xl font-bold mb-6 text-primary">{category.category}</h3>
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="px-4 py-2 bg-secondary text-foreground rounded-lg text-sm font-medium hover:border-primary border border-transparent transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
