"use client";

import React from "react";
import { useAdminData } from "@/context/AdminContext";

export function DynamicExtendedSections() {
  const { data } = useAdminData();
  const hasSkills = data.skills && data.skills.length > 0;
  const hasServices = data.services && data.services.length > 0;
  const hasEducation = data.education && data.education.length > 0;
  const hasCertifications = data.certifications && data.certifications.length > 0;
  const hasTestimonials = data.testimonials && data.testimonials.length > 0;
  const hasResume = Boolean(data.site.resumeUrl);

  if (
    !hasSkills &&
    !hasServices &&
    !hasEducation &&
    !hasCertifications &&
    !hasTestimonials &&
    !hasResume
  ) {
    return null;
  }

  return (
    <section
      id="capabilities"
      className="relative py-20 sm:py-28 px-5 sm:px-10 max-w-6xl mx-auto border-t border-[var(--color-line)]"
    >
      {hasResume && (
        <div className="mb-16 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--color-line)] bg-[var(--color-paper)] p-6 sm:p-8">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-ink-dim)]">
              Curriculum Vitae
            </p>
            <h3 className="font-serif-editorial text-2xl sm:text-3xl text-[var(--color-ink)] mt-1">
              Want the full breakdown?
            </h3>
          </div>
          <a
            href={data.site.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--color-ink)] text-[var(--color-paper)] px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
          >
            {data.site.resumeLabel || "Download Resume"} ↗
          </a>
        </div>
      )}

      {hasServices && (
        <div className="mb-20">
          <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-ink-dim)] mb-3">
            Services
          </p>
          <h2 className="font-serif-editorial text-3xl sm:text-4xl text-[var(--color-ink)] mb-8">
            What I build &amp; deliver
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {data.services.map((srv) => (
              <div
                key={srv.id}
                className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-paper)] p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block text-[11px] uppercase tracking-widest text-[var(--color-accent)] font-semibold mb-3">
                    {srv.icon || "service"}
                  </span>
                  <h3 className="text-lg font-semibold text-[var(--color-ink)] mb-2">
                    {srv.title}
                  </h3>
                  <p className="text-sm text-[var(--color-ink-dim)] leading-relaxed">
                    {srv.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {hasSkills && (
        <div className="mb-20">
          <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-ink-dim)] mb-3">
            Capabilities
          </p>
          <h2 className="font-serif-editorial text-3xl sm:text-4xl text-[var(--color-ink)] mb-8">
            Skills &amp; Stack
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {data.skills.map((group) => (
              <div
                key={group.id}
                className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-paper)] p-6"
              >
                <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-ink)] mb-4">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item, idx) => (
                    <span
                      key={`${group.id}-${idx}`}
                      className="text-xs px-3 py-1.5 rounded-full border border-[var(--color-line)] text-[var(--color-ink)] bg-black/[0.02] dark:bg-white/[0.04]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {hasEducation && (
        <div className="mb-20">
          <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-ink-dim)] mb-3">
            Education
          </p>
          <h2 className="font-serif-editorial text-3xl sm:text-4xl text-[var(--color-ink)] mb-8">
            Academic Background
          </h2>
          <div className="space-y-4">
            {data.education.map((edu) => (
              <div
                key={edu.id}
                className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-paper)] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <h3 className="text-lg font-semibold text-[var(--color-ink)]">
                    {edu.degree}
                  </h3>
                  <p className="text-sm text-[var(--color-ink-dim)]">
                    {edu.institution} · {edu.location}
                  </p>
                  {edu.description && (
                    <p className="text-sm text-[var(--color-ink-dim)] mt-2 max-w-2xl">
                      {edu.description}
                    </p>
                  )}
                </div>
                <span className="text-xs font-mono px-3 py-1 rounded-full border border-[var(--color-line)] text-[var(--color-ink-dim)] self-start sm:self-center shrink-0">
                  {edu.period}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {hasCertifications && (
        <div className="mb-20">
          <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-ink-dim)] mb-3">
            Certifications
          </p>
          <h2 className="font-serif-editorial text-3xl sm:text-4xl text-[var(--color-ink)] mb-8">
            Credentials &amp; Awards
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {data.certifications.map((cert) => (
              <div
                key={cert.id}
                className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-paper)] overflow-hidden flex flex-col"
              >
                {cert.image && (
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-40 object-cover border-b border-[var(--color-line)]"
                  />
                )}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-[var(--color-ink-dim)]">{cert.issuer} · {cert.date}</p>
                    <h3 className="text-base font-semibold text-[var(--color-ink)] mt-1">
                      {cert.title}
                    </h3>
                  </div>
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-[var(--color-accent)] hover:underline mt-4 inline-block"
                    >
                      View Credential ↗
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {hasTestimonials && (
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-ink-dim)] mb-3">
            Testimonials
          </p>
          <h2 className="font-serif-editorial text-3xl sm:text-4xl text-[var(--color-ink)] mb-8">
            Words from collaborators
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.testimonials.map((t) => (
              <blockquote
                key={t.id}
                className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-paper)] p-6 flex flex-col justify-between"
              >
                <p className="text-sm sm:text-base text-[var(--color-ink)] leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <footer className="mt-5 flex items-center gap-3">
                  {t.avatar && (
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="w-10 h-10 rounded-full object-cover border border-[var(--color-line)]"
                    />
                  )}
                  <div>
                    <div className="text-sm font-semibold text-[var(--color-ink)]">{t.name}</div>
                    <div className="text-xs text-[var(--color-ink-dim)]">
                      {t.role}{t.company ? ` at ${t.company}` : ""}
                    </div>
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
