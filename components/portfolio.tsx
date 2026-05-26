'use client'

import { useState } from 'react'
import { Briefcase, ExternalLink, Bug } from 'lucide-react'

export function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('all')

  const portfolioItems = [
    {
      title: 'E-Commerce Platform Security Audit',
      category: 'web-app',
      severity: 'Critical',
      description: 'Discovered SQL injection vulnerability allowing database access. Implemented parameterized queries and WAF rules.',
      impact: 'Prevented potential data breach affecting 50K+ users',
      technologies: ['OWASP', 'Burp Suite', 'Python'],
    },
    {
      title: 'REST API Authentication Bypass',
      category: 'api',
      severity: 'High',
      description: 'Identified JWT token validation flaw in mobile API. Demonstrated complete authentication bypass.',
      impact: 'Critical security patch deployed, preventing unauthorized access',
      technologies: ['JWT', 'API Security', 'Authentication'],
    },
    {
      title: 'Bug Bounty - XSS in User Profile',
      category: 'bug-bounty',
      severity: 'Medium',
      description: 'Found stored XSS vulnerability in user bio field. Achieved session hijacking proof of concept.',
      impact: '$2,500 bounty awarded',
      technologies: ['XSS', 'DOM', 'JavaScript'],
    },
    {
      title: 'Cloud Infrastructure Penetration Test',
      category: 'web-app',
      severity: 'Critical',
      description: 'Complete AWS environment assessment. Discovered misconfigured S3 buckets and overly permissive IAM policies.',
      impact: 'Exposed 1TB of sensitive data, remediated immediately',
      technologies: ['AWS', 'Cloud Security', 'Infrastructure'],
    },
    {
      title: 'Third-Party API Integration Vulnerability',
      category: 'api',
      severity: 'High',
      description: 'Identified rate limiting bypass in payment API. Created automated exploit for unauthorized transactions.',
      impact: 'Prevented $50K+ in fraudulent charges',
      technologies: ['API Testing', 'Rate Limiting', 'Payment Systems'],
    },
    {
      title: 'Zero-Day Exploit Development',
      category: 'bug-bounty',
      severity: 'Critical',
      description: 'Discovered and weaponized zero-day vulnerability in widely-used framework. Responsibly disclosed to vendor.',
      impact: 'Patch released, $10K bounty awarded',
      technologies: ['Exploit Dev', 'Reverse Engineering', 'C++'],
    },
  ]

  const filters = [
    { label: 'All', value: 'all' },
    { label: 'Web Apps', value: 'web-app' },
    { label: 'APIs', value: 'api' },
    { label: 'Bug Bounty', value: 'bug-bounty' },
  ]

  const filtered =
    activeFilter === 'all'
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeFilter)

  const severityColor = (severity: string) => {
    switch (severity) {
      case 'Critical':
        return 'text-destructive'
      case 'High':
        return 'text-orange-500'
      case 'Medium':
        return 'text-yellow-500'
      default:
        return 'text-green-500'
    }
  }

  return (
    <section id="portfolio" className="py-20 px-6 bg-background transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <div className="space-y-12">
          {/* Section Header */}
          <div className="flex items-center gap-3">
            <Briefcase className="w-6 h-6 text-primary" />
            <h2 className="text-4xl font-semibold text-foreground">Security Engagements</h2>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-4">
            {filters.map((filter) => (
              <button
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                className={`px-6 py-2 rounded-lg font-mono text-sm transition-all ${
                  activeFilter === filter.value
                    ? 'bg-primary text-primary-foreground neon-glow'
                    : 'border border-border text-muted-foreground hover:border-primary'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* Portfolio Cards */}
          <div className="grid gap-6">
            {filtered.map((item, index) => (
              <div
                key={index}
                className="card-hover border border-border rounded-lg p-8 group bg-card"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-2xl font-semibold text-foreground group-hover:text-primary transition-colors">
                        {item.title}
                      </h3>
                      <p className={`text-sm font-bold mt-2 ${severityColor(item.severity)}`}>
                        {item.severity} Severity
                      </p>
                    </div>
                    <Bug className={`w-6 h-6 ${severityColor(item.severity)}`} />
                  </div>

                  <p className="text-muted-foreground leading-relaxed">{item.description}</p>

                  <div className="bg-background rounded p-4 border-l-2 border-primary">
                    <p className="text-primary font-mono text-sm">Impact:</p>
                    <p className="text-foreground text-sm mt-1">{item.impact}</p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-3 py-1 bg-card border border-primary text-primary rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
