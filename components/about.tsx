"use client"

import { motion } from "framer-motion"

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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
    <section id="about" className="py-20 px-4 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-bold mb-12">
            About <span className="text-primary">Me</span>
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div variants={itemVariants}>
              <img src="/professional-developer-portrait.jpg" alt="Mohamed Essam" className="rounded-lg border border-border" />
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                I am a results-driven Mobile App Developer with over 5 years of experience in the complete application
                lifecycle. I specialize in the Flutter framework and Dart programming language, leveraging services like
                Firebase to build robust, scalable, and visually appealing mobile solutions.
              </p>

              <p className="text-lg text-muted-foreground leading-relaxed">
                My expertise lies in translating client requirements into intuitive interfaces and seamless user
                experiences, always focusing on performance and clean architecture. I have successfully delivered
                multiple production apps with millions of downloads across Google Play and the App Store.
              </p>

              <p className="text-lg text-muted-foreground leading-relaxed">
                I'm passionate about staying updated with the latest mobile development trends, best practices, and
                emerging technologies. I believe in writing clean, maintainable code and collaborating effectively with
                cross-functional teams to deliver exceptional results.
              </p>

              <div className="pt-4">
                <a
                  href="mailto:mohamedessam.me@hotmail.com"
                  className="inline-block px-6 py-2 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity"
                >
                  Get in Touch
                </a>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
