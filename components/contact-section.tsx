"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Github, Linkedin, Mail } from "lucide-react"

interface ContactSectionProps {
  profile: {
    html_url: string
    email: string | null
  } | null
}

export function ContactSection({ profile }: ContactSectionProps) {
  const contactMethods = [
    {
      icon: Github,
      label: "GitHub",
      value: profile?.html_url || "https://github.com/abdallahzeiada",
      href: profile?.html_url || "https://github.com/abdallahzeiada",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "Connect on LinkedIn",
      href: "https://www.linkedin.com/in/abdallah-zeiada/",
    },
    {
      icon: Mail,
      label: "Email",
      value: profile?.email || "abdallahzeiada10@gmail.com",
      href: `mailto:${profile?.email || "abdallahzeiada10@gmail.com"}`,
    },
  ]

  return (
    <section id="contact" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Get in Touch</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. Feel
            free to reach out!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {contactMethods.map((method, index) => {
            const Icon = method.icon
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardContent className="pt-6">
                  <div className="flex flex-col items-center text-center gap-4">
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">{method.label}</h3>
                      <p className="text-sm text-muted-foreground mb-4 break-all">{method.value}</p>
                      <Button variant="outline" size="sm" asChild>
                        <a
                          href={method.href}
                          target={method.label !== "Email" ? "_blank" : undefined}
                          rel={method.label !== "Email" ? "noopener noreferrer" : undefined}
                        >
                          Connect
                        </a>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
