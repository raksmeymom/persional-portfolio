"use client";

import {
  Zap,
  Code,
  Database,
  Cloud,
  Lock,
  Braces,
  Server,
  Shield,
  Layers,
  GitBranch,
  Terminal,
  Gauge,
  Container,
  X,
  Figma,
  Wifi,
  Globe,
  FileCode,
} from "lucide-react";
import { useState } from "react";

export function Skills() {
  const [activeFilter, setActiveFilter] = useState("All");
  const skillCategories = [
    {
      title: "Frontend Development",
      icon: Code,
      skills: [
        { name: "React & Next.js", icon: Braces },
        { name: "TypeScript", icon: Braces },
        { name: "Tailwind CSS", icon: Gauge },
        { name: "JavaScript/ES6+", icon: Braces },
        { name: "HTML5 & CSS3", icon: Code },
        { name: "Responsive Design", icon: Layers },
      ],
    },
    {
      title: "Tools",
      icon: Server,
      skills: [
        { name: "Burp Suite", icon: Shield },
        { name: "Docker", icon: Server },
        { name: "PostgreSQL Mysql", icon: Database },
        { name: "Git & GitHub", icon: GitBranch },
        { name: "Azure", icon: Cloud },
        { name: "VS Code", icon: Terminal },
        { name: "Postman", icon: Zap },
        { name: "Nmap & Wireshark", icon: Wifi },
      ],
    },
    {
      title: "Development",
      icon: Code,
      skills: [
        { name: "React & Next.js", icon: Globe },
        { name: "TypeScript", icon: FileCode },
        { name: "Docker", icon: Container },
        { name: "CI/CD Pipelines", icon: GitBranch },
        { name: "Linux Administration", icon: Terminal },
        { name: "Git & Version Control", icon: GitBranch },
      ],
    },
    {
      title: "Security & Best Practices",
      icon: Shield,
      skills: [
        { name: "OWASP Top 10", icon: Shield },
        { name: "API Security Testing", icon: Lock },
        { name: "Penetration Testing", icon: Shield },
        { name: "Secure Coding", icon: Lock },
        { name: "SQL Injection Prevention", icon: Shield },
        { name: "XSS & CSRF Protection", icon: Lock },
        { name: "Data Encryption", icon: Lock },
        { name: "Security Compliance", icon: Shield },
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="py-20 px-6 bg-background transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto">
        <div className="space-y-12">
          {/* Section Header */}
          <div className="flex items-center gap-3">
            <Zap className="w-6 h-6 text-primary" />
            <h2 className="text-4xl font-semibold text-foreground">
              Technical Skills
            </h2>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveFilter("All")}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeFilter === "All"
                  ? "bg-primary text-primary-foreground"
                  : "border border-border text-muted-foreground hover:border-primary"
              }`}
            >
              All Skills
            </button>
            {skillCategories.map((category) => (
              <button
                key={category.title}
                onClick={() => setActiveFilter(category.title)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeFilter === category.title
                    ? "bg-primary text-primary-foreground"
                    : "border border-border text-muted-foreground hover:border-primary"
                }`}
              >
                {category.title}
              </button>
            ))}
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {skillCategories
              .filter(
                (cat) => activeFilter === "All" || cat.title === activeFilter,
              )
              .map((category) => {
                const CategoryIcon = category.icon;
                return (
                  <div
                    key={category.title}
                    className="card-hover border border-border rounded-lg p-6 bg-card"
                  >
                    <div className="flex items-center gap-3 mb-6">
                      <CategoryIcon className="w-5 h-5 text-primary" />
                      <h3 className="text-xl font-semibold text-primary">
                        {category.title}
                      </h3>
                    </div>
                    <div className="space-y-3">
                      {category.skills.map((skill) => {
                        const SkillIcon = skill.icon;
                        return (
                          <div
                            key={skill.name}
                            className="flex items-center gap-3"
                          >
                            <SkillIcon className="w-4 h-4 text-secondary flex-shrink-0" />
                            <span className="text-foreground">
                              {skill.name}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
          </div>

          {/* Proficiency Highlights */}
          <div className="border-t border-border pt-12">
            <h3 className="text-2xl font-semibold text-foreground mb-6">
              Core Expertise
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  name: "Full Stack",
                  icon: Layers,
                  desc: "End-to-end web application development",
                },
                {
                  name: "Security",
                  icon: Shield,
                  desc: "Secure coding & vulnerability assessment",
                },
                {
                  name: "Frontend",
                  icon: Globe,
                  desc: "Responsive web design & development",
                },
              ].map((expertise) => {
                const ExpertiseIcon = expertise.icon;
                return (
                  <div
                    key={expertise.name}
                    className="card-hover border border-border rounded-lg p-6 text-center bg-card"
                  >
                    <ExpertiseIcon className="w-8 h-8 text-primary mx-auto mb-3" />
                    <div className="font-semibold text-primary text-lg">
                      {expertise.name}
                    </div>
                    <div className="text-muted-foreground text-sm mt-2">
                      {expertise.desc}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
