import { GitBranch } from 'lucide-react'

export function Methodology() {
  const phases = [
    {
      phase: '01',
      title: 'Reconnaissance',
      description: 'Passive and active information gathering to understand the target system architecture, technologies, and potential attack surface.',
      tasks: ['OSINT', 'Network Scanning', 'Technology Profiling', 'Scope Definition'],
    },
    {
      phase: '02',
      title: 'Enumeration',
      description: 'Detailed probing of services, applications, and systems to identify specific vulnerabilities and misconfigurations.',
      tasks: ['Service Detection', 'Version Identification', 'Configuration Review', 'Access Testing'],
    },
    {
      phase: '03',
      title: 'Exploitation',
      description: 'Methodical testing of identified vulnerabilities to prove exploitability and assess real-world impact.',
      tasks: ['Exploit Development', 'Privilege Escalation', 'Lateral Movement', 'Impact Validation'],
    },
    {
      phase: '04',
      title: 'Analysis & Reporting',
      description: 'Comprehensive documentation of findings with risk prioritization, remediation guidance, and executive summaries.',
      tasks: ['Vulnerability Assessment', 'Risk Scoring', 'Recommendations', 'Report Generation'],
    },
  ]

  return (
    <section id="methodology" className="py-20 px-6 bg-background transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <div className="space-y-12">
          {/* Section Header */}
          <div className="flex items-center gap-3">
            <GitBranch className="w-6 h-6 text-primary" />
            <h2 className="text-4xl font-semibold text-foreground">Methodology</h2>
          </div>

          {/* Phases */}
          <div className="space-y-8">
            {phases.map((item, index) => (
              <div
                key={index}
                className="grid md:grid-cols-12 gap-6 items-start"
              >
                {/* Phase Number */}
                <div className="md:col-span-2">
                  <div className="text-6xl font-bold text-primary opacity-20">
                    {item.phase}
                  </div>
                </div>

                {/* Content */}
                <div className="md:col-span-10 border-l-2 border-primary pl-6 space-y-4">
                  <h3 className="text-2xl font-semibold text-foreground">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.description}</p>

                  {/* Tasks */}
                  <div className="flex flex-wrap gap-3">
                    {item.tasks.map((task) => (
                      <div
                        key={task}
                        className="px-4 py-2 bg-card border border-border rounded text-primary font-mono text-sm hover-glow transition-all"
                      >
                        {task}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="bg-card border border-border rounded-lg p-8 text-center space-y-4 hover-glow transition-all">
            <h3 className="text-2xl font-semibold text-foreground">
              Ready for a Security Assessment?
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Every engagement is tailored to your specific requirements. Contact me to discuss your security needs.
            </p>
            <a
              href="#contact"
              className="btn-primary-hover inline-block px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-lg"
            >
              Schedule a Consultation
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
