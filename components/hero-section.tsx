"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { Github, Linkedin, Mail } from "lucide-react"

interface HeroSectionProps {
  profile: {
    name: string
    login: string
    bio: string
    avatar_url: string
    html_url: string
  } | null
}

export function HeroSection({ profile }: HeroSectionProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  }

  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20">
      <motion.div variants={containerVariants} initial="hidden" animate="visible" className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16">
          <motion.div variants={itemVariants} className="flex-shrink-0">
            <div className="relative h-80 w-64 md:h-80 md:w-64 rounded-2xl overflow-hidden border-4 border-primary/20 shadow-2xl">
              <Image
                src="/profile.jpg"
                alt={profile?.name || "Profile"}
                fill
                className="object-contain"
                priority
                quality={100}
                unoptimized
              />
            </div>
          </motion.div>

          <div className="flex-1 text-center md:text-left">
            <motion.h1 variants={itemVariants} className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 text-balance">
              {profile?.name || "Developer"}
            </motion.h1>

            <motion.p variants={itemVariants} className="text-lg md:text-xl text-muted-foreground mb-4 font-mono">
              @{profile?.login || "username"}
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-base md:text-lg text-muted-foreground mb-8 leading-relaxed text-pretty"
            >
              {profile?.bio || "Building digital experiences for the web."}
            </motion.p>

            <motion.div variants={itemVariants} className="flex gap-4 justify-center md:justify-start mb-8">
              <Button variant="default" size="lg" asChild>
                <a href="#projects">View Projects</a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="#contact">Get in Touch</a>
              </Button>
            </motion.div>

            <motion.div variants={itemVariants} className="flex gap-4 justify-center md:justify-start">
              <Button variant="ghost" size="icon" asChild>
                <a href={profile?.html_url || "#"} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <Github className="h-5 w-5" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="#contact" aria-label="LinkedIn">
                  <Linkedin className="h-5 w-5" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="#contact" aria-label="Email">
                  <Mail className="h-5 w-5" />
                </a>
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
