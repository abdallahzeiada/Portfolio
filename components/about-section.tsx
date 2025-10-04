"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"

interface AboutSectionProps {
  profile: {
    bio: string
    public_repos: number
    followers: number
    following: number
  } | null
  languages: string[]
}

export function AboutSection({ profile, languages }: AboutSectionProps) {
  const allSkills = [
    "HTML",
    "CSS",
    "JavaScript",
    "Bootstrap",
    "Tailwind CSS",
    "React",
    "Redux",
    "Next.js",
    "Supabase",
    "C#",
    ".NET",
    "Angular",
    "Git / GitHub",
    "Responsive Design",
  ]

  return (
    <section id="about" className="py-20 px-4 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">About Me</h2>
          <p className="text-lg leading-relaxed text-muted-foreground mb-8 text-pretty">
            {profile?.bio ||
              "I'm a passionate developer focused on creating elegant solutions to complex problems. With expertise in modern web technologies, I build applications that are both functional and beautiful."}
          </p>
          <p className="text-lg leading-relaxed text-muted-foreground text-pretty">
            I believe in writing clean, maintainable code and staying up-to-date with the latest industry trends. When
            I'm not coding, you can find me contributing to open-source projects and exploring new technologies.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h3 className="text-2xl font-bold mb-6">Skills & Technologies</h3>
          <div className="flex flex-wrap gap-3">
            {allSkills.map((skill) => (
              <Badge key={skill} variant="secondary" className="text-sm px-4 py-2">
                {skill}
              </Badge>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
