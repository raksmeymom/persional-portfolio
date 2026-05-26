"use client";

import { useState } from "react";
import { Send, MessageSquare, Phone, MapPin } from "lucide-react";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("[v0] Form submitted:", formData);
    setSubmitted(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section
      id="contact"
      className="py-20 px-6 bg-background transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto">
        <div className="space-y-12">
          {/* Section Header */}
          <div className="flex items-center gap-3">
            <MessageSquare className="w-6 h-6 text-primary" />
            <h2 className="text-4xl font-semibold text-foreground">
              Get In Touch
            </h2>
          </div>

          {/* Contact Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              {
                icon: Mail,
                label: "Email",
                value: "momraksmey5@gmail.com",
                href: "mailto:momraksmey5@gmail.com",
              },
              {
                icon: Phone,
                label: "Phone",
                value: "+8 (555) 081438933",
                href: "tel:+8555081438933",
              },
              {
                icon: MapPin,
                label: "Location",
                value: "Phonom Penh, Cambodia",
                href: "#",
              },
            ].map((contact, index) => {
              const Icon = contact.icon;
              return (
                <a
                  key={index}
                  href={contact.href}
                  className="card-hover text-center bg-card rounded-lg p-6 border border-border"
                >
                  <Icon className="w-8 h-8 text-primary mx-auto mb-4" />
                  <div className="font-semibold text-muted-foreground text-sm uppercase tracking-wider">
                    {contact.label}
                  </div>
                  <div className="text-foreground mt-2 font-mono">
                    {contact.value}
                  </div>
                </a>
              );
            })}
          </div>

          {/* Contact Form */}
          <div className="card-hover max-w-2xl mx-auto rounded-lg p-8 bg-card border border-border">
            {submitted && (
              <div className="mb-6 p-4 bg-primary/10 border border-primary rounded-lg text-primary text-center">
                Message sent successfully! I&apos;ll get back to you soon.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-muted-foreground font-mono text-sm">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-background border border-border rounded px-4 py-3 text-foreground focus:border-primary focus:outline-none transition-colors"
                    placeholder="Mom Raksmey"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-muted-foreground font-mono text-sm">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-background border border-border rounded px-4 py-3 text-foreground focus:border-primary focus:outline-none transition-colors"
                    placeholder="momraksmey5@gmail.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-muted-foreground font-mono text-sm">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full bg-background border border-border rounded px-4 py-3 text-foreground focus:border-primary focus:outline-none transition-colors"
                  placeholder="What is this about?"
                />
              </div>

              <div className="space-y-2">
                <label className="text-muted-foreground font-mono text-sm">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full bg-background border border-border rounded px-4 py-3 text-foreground focus:border-primary focus:outline-none transition-colors resize-none"
                  placeholder="Tell me about your security needs..."
                />
              </div>

              <button
                type="submit"
                className="btn-primary-hover w-full bg-primary text-primary-foreground font-semibold py-3 rounded-lg flex items-center justify-center gap-2"
              >
                Send Message
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Mail(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      {...props}
    >
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}
