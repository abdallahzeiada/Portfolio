import { HeroSection } from "@/components/hero-section"
import { ProjectsSection } from "@/components/projects-section"
import { AboutSection } from "@/components/about-section"
import { ContactSection } from "@/components/contact-section"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

interface GitHubProfile {
  name: string
  login: string
  bio: string
  avatar_url: string
  html_url: string
  email: string | null
  public_repos: number
  followers: number
  following: number
}

interface Repository {
  id: number
  name: string
  description: string
  html_url: string
  language: string
  stargazers_count: number
  forks_count: number
  topics: string[]
}

async function getGitHubProfile(): Promise<GitHubProfile | null> {
  try {
    const res = await fetch("https://api.github.com/users/abdallahzeiada", {
      next: { revalidate: 3600 }, // Revalidate every hour
    })
    if (!res.ok) return null
    return res.json()
  } catch (error) {
    console.error("[v0] Error fetching GitHub profile:", error)
    return null
  }
}

async function getGitHubRepositories(): Promise<Repository[]> {
  try {
    const res = await fetch("https://api.github.com/search/repositories?q=user:abdallahzeiada+topic:portfolio", {
      next: { revalidate: 3600 }, // Revalidate every hour
    })
    if (!res.ok) return []
    const data = await res.json()
    return data.items || []
  } catch (error) {
    console.error("[v0] Error fetching GitHub repositories:", error)
    return []
  }
}

export default async function Home() {
  const [profile, repositories] = await Promise.all([getGitHubProfile(), getGitHubRepositories()])

  // Extract unique languages from repositories
  const languages = Array.from(new Set(repositories.map((repo) => repo.language).filter(Boolean)))

  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection profile={profile} />
      <ProjectsSection repositories={repositories} />
      <AboutSection profile={profile} languages={languages} />
      <ContactSection profile={profile} />
      <Footer />
    </main>
  )
}
