"use client";

import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { ImagePreviewModal } from "@/components/ui/image-preview-modal";
import { motion } from "framer-motion";
import { Download, Expand } from "lucide-react";
import { useState } from "react";

type Project = {
  title: string;
  description: string;
  image: string;
  screenshots?: string[];
  tags: string[];
  playStore: string;
  appStore: string;
};

const projects: Project[] = [
  {
    title: "Dr. House - Modern Healthcare Appointment Platform",
    description:
      "A comprehensive mobile healthcare platform connecting patients with medical specialists, featuring real-time appointment booking and multi-language support.",
    image: "/dr-house-app.jpg",
    screenshots: [
      "/dr-house/screenshot-1.jpg",
      "/dr-house/screenshot-2.jpg",
      "/dr-house/screenshot-3.jpg",
      "/dr-house/screenshot-4.jpg",
    ],
    tags: ["Flutter", "BLoC", "Firebase", "Healthcare"],
    playStore: "#",
    appStore: "#",
  },
  {
    title: "Manara Community",
    description:
      "Community platform connecting professionals and enthusiasts with networking and collaboration features.",
    image: "/community-app-interface.jpg",
    tags: ["Flutter", "Firebase", "Social"],
    playStore:
      "https://play.google.com/store/apps/details?id=com.iometer.manara",
    appStore:
      "https://apps.apple.com/ru/app/manara-community/id6748657715?l=en-GB",
  },
  {
    title: "Lasirena Community",
    description:
      "Community app for a leading Egyptian developer community with social features and networking.",
    image: "/community-app-interface.jpg",
    tags: ["Flutter", "Firebase", "Social"],
    playStore:
      "https://play.google.com/store/apps/details?id=com.iometer.lasirena&hl=en",
    appStore:
      "https://apps.apple.com/ru/app/lasirena-community/id6748661226?l=en-GB",
  },
  {
    title: "JW Marriott Residences Al Jazi",
    description:
      "Exclusive app for residents to manage services, payments, and community features.",
    image: "/luxury-residential-app.jpg",
    tags: ["Flutter", "Payments", "Firebase"],
    playStore:
      "https://play.google.com/store/apps/details?id=com.iometer.jwmarriott",
    appStore:
      "https://apps.apple.com/eg/app/jw-marriott-residences-al-jazi/id6670202084",
  },
  {
    title: "ioMeter Community",
    description:
      "Unified app for utility consumption tracking, bill management, and community services.",
    image: "/utility-management-app.jpg",
    tags: ["Flutter", "Payments", "Analytics"],
    playStore:
      "https://play.google.com/store/apps/details?id=com.thed.iometer&hl=en&gl=US",
    appStore: "https://apps.apple.com/eg/app/iometer-community/id1588429456",
  },
  {
    title: "EmKan Arabia",
    description:
      "Fintech app with comprehensive payment integrations and financial management features.",
    image: "/fintech-mobile-app.jpg",
    tags: ["Flutter", "Fintech", "Payments"],
    playStore: "https://play.google.com/store/apps/details?id=com.emkan",
    appStore:
      "https://apps.apple.com/us/app/%D8%A5%D9%85%D9%83%D8%A7%D9%86-%D8%A7%D9%84%D8%B9%D8%B1%D8%A8%D9%8A%D8%A9/id1573601431",
  },
  {
    title: "Hamlaa App",
    description:
      "Shipping and logistics app with real-time tracking, chat, and social login integration.",
    image: "/logistics-shipping-app.jpg",
    tags: ["Flutter", "Maps", "Chat"],
    playStore: "https://play.google.com/store/apps/details?id=com.hamlaa.app",
    appStore:
      "https://apps.apple.com/eg/app/hamla-%D8%AD%D9%85%D9%84%D8%A9/id1586963009",
  },
  {
    title: "Mohameek",
    description:
      "Legal services platform connecting lawyers and clients in Saudi Arabia with easy access to legal consultation.",
    image: "/placeholder.jpg",
    tags: ["Flutter", "Legal", "Business"],
    playStore: "#",
    appStore: "https://apps.apple.com/eg/app/mohameek/id1604795983",
  },
  {
    title: "كرنڤال",
    description:
      "Entertainment and events platform offering a comprehensive carnival experience with booking and social features.",
    image: "/placeholder.jpg",
    tags: ["Flutter", "Entertainment", "Events"],
    playStore: "#",
    appStore:
      "https://apps.apple.com/eg/app/%D9%83%D8%B1%D9%86%DA%A4%D8%A7%D9%84/id6462308486",
  },
  {
    title: "Volvo Car Care",
    description:
      "A comprehensive mobile app for Volvo car owners providing services and a store for car parts, making it a one-stop solution for all Volvo car-related needs.",
    image: "/volvo.jpg",
    tags: ["Flutter", "Automotive", "E-commerce"],
    playStore: "#",
    appStore: "#",
  },
];

function ProjectCarousel({ project }: { project: Project }) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <>
      <Carousel className="w-full h-full">
        <CarouselContent>
          {[project.image, ...(project.screenshots || [])].map(
            (image, index) => (
              <CarouselItem key={index}>
                <div className="relative h-56">
                  <img
                    src={image}
                    alt={`${project.title} screenshot ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-2 right-2 bg-background/80 hover:bg-background/90"
                    onClick={() => setSelectedImage(image)}
                  >
                    <Expand className="h-4 w-4" />
                  </Button>
                </div>
              </CarouselItem>
            )
          )}
        </CarouselContent>
        <CarouselPrevious className="absolute left-2 -translate-y-1/2" />
        <CarouselNext className="absolute right-2 -translate-y-1/2" />
      </Carousel>
      <ImagePreviewModal
        isOpen={!!selectedImage}
        onClose={() => setSelectedImage(null)}
        imageUrl={selectedImage || ""}
      />
    </>
  );
}

export default function Projects() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section
      id="projects"
      className="py-32 px-4 bg-gradient-to-b from-background via-background to-secondary/5"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div variants={itemVariants} className="mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-4 text-balance">
              Featured{" "}
              <span className="bg-gradient-to-r from-primary to-cyan-400 bg-clip-text text-transparent">
                Projects
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Explore the mobile applications I've built, showcasing expertise
              in Flutter, Firebase, and modern app architecture.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group relative bg-card border border-border rounded-xl overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
              >
                <div className="relative overflow-hidden h-56 bg-secondary">
                  {project.screenshots ? (
                    <ProjectCarousel project={project} />
                  ) : (
                    <img
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full border border-primary/20 hover:border-primary/50 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <a
                      href={project.playStore}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-secondary hover:bg-secondary/80 text-foreground rounded-lg transition-all duration-200 text-sm font-semibold border border-border hover:border-primary/30"
                    >
                      <Download size={16} />
                      Play Store
                    </a>
                    <a
                      href={project.appStore}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg transition-all duration-200 text-sm font-semibold"
                    >
                      <Download size={16} />
                      App Store
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
