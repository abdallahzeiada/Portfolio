export function Footer() {
  return (
    <footer className="border-t border-border py-8 px-4">
      <div className="max-w-7xl mx-auto text-center text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} Portfolio. Built with Next.js, Tailwind CSS, and shadcn/ui.</p>
      </div>
    </footer>
  )
}
