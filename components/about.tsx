import {
  Shield,
  Mail,
  Phone,
  MapPin,
  Instagram,
  CheckCircle,
} from "lucide-react";

export function About() {
  return (
    <section
      id="about"
      className="py-20 px-6 bg-background transition-colors duration-300"
    >
      <div className="max-w-4xl mx-auto space-y-10">
        {/* About Me Card */}
        <div className="rounded-2xl border border-border bg-card/60 backdrop-blur-sm p-6 flex items-start gap-5">
          {/* Avatar */}
          <div className="shrink-0 w-20 h-20 rounded-full overflow-hidden border-2 border-primary shadow-lg shadow-primary/30">
            <img
              src="/profile.jpg"
              alt="Mom Raksmey"
              className="w-full h-full object-cover"
            />
          </div>
          {/* Text */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <h2 className="text-3xl font-bold text-foreground">About Me.</h2>
              <CheckCircle className="w-6 h-6 text-primary fill-primary/20" />
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-lg">
              Hi My Name is{" "}
              <span className="font-bold text-foreground">Mom Raksmey</span>. I
              am a Full-Stack Security Specialist delivering secure, scalable,
              and impactful web applications that protect brands and attract
              trust.
            </p>
          </div>
        </div>

        {/* Software / Tech Stack Skills */}
        <div className="space-y-5">
          <h3 className="text-center text-xl font-semibold text-foreground">
            Software Skills
          </h3>
          <div className="flex flex-wrap justify-center gap-8">
            {[
              {
                label: "Penetration\nTesting",
                bg: "from-orange-500 to-red-600",
                text: "PT",
              },
              {
                label: "Web App\nSecurity",
                bg: "from-blue-500 to-indigo-600",
                text: "WA",
              },
              {
                label: "Cloud\nSecurity",
                bg: "from-cyan-500 to-blue-600",
                text: "CS",
              },
              {
                label: "Frontend\nDevelopment",
                bg: "from-purple-500 to-pink-600",
                text: "FD",
              },
              {
                label: "Burp\nSuite",
                bg: "from-gray-600 to-gray-800",
                text: "BS",
              },
            ].map((skill) => (
              <div
                key={skill.label}
                className="flex flex-col items-center gap-2"
              >
                <div
                  className={`w-16 h-16 rounded-full bg-gradient-to-br ${skill.bg} flex items-center justify-center shadow-lg border-2 border-white/10`}
                >
                  <span className="text-white font-bold text-sm">
                    {skill.text}
                  </span>
                </div>
                <span className="text-muted-foreground text-xs text-center whitespace-pre-line leading-tight">
                  {skill.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Technical Skills & Contact */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Technical Skills */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground">
              Technical Skills
            </h3>
            <div className="rounded-2xl border border-primary/40 bg-primary/10 p-5">
              <div className="flex justify-around">
                {[
                  { icon: "🔍", label: "Vulnerability\nAssessment" },
                  { icon: "🛡️", label: "Secure\nDevelopment" },
                  { icon: "☁️", label: "Cloud\nArchitecture" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col items-center gap-2"
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center text-2xl">
                      {item.icon}
                    </div>
                    <span className="text-xs text-foreground text-center whitespace-pre-line leading-tight">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="space-y-3 pt-2">
              <h3 className="text-lg font-semibold text-foreground">
                Highlights
              </h3>
              {[
                { label: "Full-Stack Projects", value: "25+" },
                { label: "Vulnerabilities Fixed", value: "250+" },
                { label: "Security Audits", value: "80+" },
                { label: "Years of Experience", value: "1+" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="border-l-2 border-primary pl-4"
                >
                  <div className="text-primary font-bold text-2xl">
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground text-xs">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Us */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-primary">Contact Us</h3>
            <div className="space-y-3">
              {[
                { icon: Mail, text: "momraksmey5@gmail.com" },
                { icon: Phone, text: "+855 081438933" },
                { icon: MapPin, text: "Phnom Penh, Cambodia" },
                { icon: Instagram, text: "@raksmey_security" },
              ].map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="flex items-center gap-3 text-muted-foreground text-sm"
                >
                  <div className="w-8 h-8 rounded-full border border-border flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-primary" />
                  </div>
                  {text}
                </div>
              ))}
            </div>

            {/* Available badge */}
            <div className="mt-4 rounded-xl border border-dashed border-primary/50 bg-primary/5 p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                <Shield className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-foreground font-semibold text-sm">
                  Available
                </p>
                <p className="text-muted-foreground text-xs">
                  Freelance | Remote | Contract
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom quote */}
        <div className="flex items-start gap-4 border-t border-border pt-6">
          <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center shrink-0 mt-1">
            <span className="text-primary text-lg">💬</span>
          </div>
          <p className="text-muted-foreground text-sm leading-relaxed">
            I build applications that are secure, clean, and unforgettable.
            Every project is a chance to bring security and performance to life
            — and I&apos;m ready to do the same for your brand.
          </p>
        </div>
      </div>
    </section>
  );
}
