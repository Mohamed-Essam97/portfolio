"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  MessageSquare,
} from "lucide-react";

const contactMethods = [
  {
    icon: Mail,
    label: "Email",
    value: "mohamedessam.me@hotmail.com",
    href: "mailto:mohamedessam.me@hotmail.com",
  },
  {
    icon: MessageSquare,
    label: "WhatsApp",
    value: "+20 115 646 0761",
    href: "https://wa.me/201156460761",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/mohamedessam-me",
    href: "https://linkedin.com/in/mohamedessam-me",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/mohamedessam",
    href: "https://github.com/Mohamed-Essam97",
  },
];

export default function Contact() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section
      id="contact"
      className="py-32 px-4 bg-gradient-to-b from-secondary/5 to-background"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-4 text-balance">
              Let's work{" "}
              <span className="bg-gradient-to-r from-primary to-cyan-400 bg-clip-text text-transparent">
                together
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              I'm always interested in hearing about new projects and
              opportunities. Feel free to reach out through any of these
              channels!
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {contactMethods.map((method, index) => {
              const Icon = method.icon;
              return (
                <motion.a
                  key={index}
                  href={method.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  variants={itemVariants}
                  className="group bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon
                        className="text-primary group-hover:scale-110 transition-transform duration-300"
                        size={24}
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-1 group-hover:text-primary transition-colors">
                        {method.label}
                      </h3>
                      <p className="text-muted-foreground text-sm">
                        {method.value}
                      </p>
                    </div>
                    <ArrowRight
                      className="text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      size={20}
                    />
                  </div>
                </motion.a>
              );
            })}
          </div>

          <motion.div variants={itemVariants} className="text-center">
            <a
              href="mailto:mohamedessam.me@hotmail.com"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-cyan-400 text-primary-foreground rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/30 transition-all duration-300 hover:scale-105"
            >
              Send Me an Email
              <ArrowRight size={20} />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
