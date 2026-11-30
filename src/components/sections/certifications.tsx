/**
 * Certifications Section — with verification links where available
 */

import React from "react";
import { BadgeCheck, ExternalLink } from "lucide-react";
import { PageHeading } from "@/src/components/ui/page-heading";
import { CERTIFICATIONS } from "@/src/constants/profile";

export function CertificationsSection() {
  return (
    <section id="certifications" className="py-16 px-4 md:px-6">
      <div className="max-w-5xl mx-auto">
        <PageHeading lead="My" accent="Certifications" />
        <ul className="grid sm:grid-cols-2 gap-4">
          {CERTIFICATIONS.map((cert) => (
            <li key={cert.title} className="glass-card rounded-xl p-5 flex gap-3">
              <BadgeCheck className="w-6 h-6 text-droid-400 shrink-0" />
              <div className="space-y-1">
                <h3 className="font-semibold text-sm text-zinc-100">{cert.title}</h3>
                {cert.issuer && (
                  <p className="text-xs text-zinc-400">
                    {cert.issuer} · {cert.date}
                  </p>
                )}
                {cert.url && (
                  <a href={cert.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-medium text-droid-300 hover:underline">
                    Verify <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
