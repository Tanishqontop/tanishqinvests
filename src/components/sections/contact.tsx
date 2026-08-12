import Link from "next/link";
import { Mail, ExternalLink, Code, Download, Phone } from "lucide-react";
import { SectionHeading, FadeIn } from "@/components/motion";
import { SITE } from "@/lib/constants";

const links = [
  { label: "Email", href: `mailto:${SITE.email}`, icon: Mail, external: false },
  { label: "Phone", href: `tel:${SITE.phone}`, icon: Phone, external: false },
  { label: "LinkedIn", href: SITE.linkedin, icon: ExternalLink, external: true },
  { label: "GitHub", href: SITE.github, icon: Code, external: true },
  { label: "Resume", href: "/resume.pdf", icon: Download, external: false },
];

export function Contact() {
  return (
    <section id="contact" className="section-padding border-t border-border bg-card">
      <div className="container-narrow text-center">
        <SectionHeading
          title="Contact"
          subtitle="Open to conversations about venture capital, startups, and emerging technologies."
          className="mb-8 [&>h2]:text-center [&>p]:mx-auto"
        />
        <FadeIn>
          <div className="flex flex-wrap justify-center gap-4">
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className="inline-flex items-center gap-2 rounded-md border border-border bg-background px-5 py-2.5 text-sm transition-colors hover:bg-hover"
              >
                <link.icon className="h-4 w-4" />
                {link.label}
              </Link>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
