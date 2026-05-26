import { Shield } from 'lucide-react'

export function About() {
  return (
    <section id="about" className="py-20 px-6 bg-background transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <div className="space-y-8">
          {/* Section Header */}
          <div className="flex items-center gap-3">
            <Shield className="w-6 h-6 text-primary" />
            <h2 className="text-4xl font-semibold text-foreground">About Me</h2>
          </div>

          {/* Content Grid */}
          <div className="grid md:grid-cols-2 gap-12">
            {/* Main text */}
            <div className="space-y-6">
              <p className="text-muted-foreground text-lg leading-relaxed">
                Full-stack security specialist with 5+ years of experience in penetration testing, secure development, and cloud architecture. I build secure applications from frontend to backend, combining offensive security knowledge with defensive best practices.
              </p>
              
              <p className="text-muted-foreground text-lg leading-relaxed">
                I&apos;ve worked with Fortune 500 companies and fast-growing startups to develop secure web applications, implement DevOps security, conduct comprehensive assessments, and mentor development teams on secure coding practices.
              </p>

              <p className="text-muted-foreground text-lg leading-relaxed">
                Whether building resilient backend systems, securing React frontends, architecting cloud infrastructure, or discovering zero-day exploits, I bring expertise across the full technology stack.
              </p>
            </div>

            {/* Stats */}
            <div className="space-y-6">
              {[
                { label: 'Full-Stack Projects', value: '25+' },
                { label: 'Vulnerabilities Fixed', value: '250+' },
                { label: 'Security Audits', value: '80+' },
                { label: 'Years of Experience', value: '5+' },
              ].map((stat) => (
                <div key={stat.label} className="border-l-2 border-primary pl-4">
                  <div className="text-primary font-semibold text-3xl">{stat.value}</div>
                  <div className="text-muted-foreground text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
