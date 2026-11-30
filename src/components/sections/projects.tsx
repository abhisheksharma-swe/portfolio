/**
 * Work Section — case studies with screenshots, then smaller projects
 */

import React from "react";
import Image from "next/image";
import { Github, PlayCircle, Smartphone } from "lucide-react";
import { PageHeading } from "@/src/components/ui/page-heading";
import { CASE_STUDIES, OTHER_PROJECTS } from "@/src/constants/profile";

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <li key={tag} className="px-2.5 py-0.5 rounded-full text-[11px] border border-droid-500/20 bg-droid-500/10 text-droid-300">
          {tag}
        </li>
      ))}
    </ul>
  );
}

function Links({ github, demo, name, store }: { github: string; demo: string; name: string; store?: string }) {
  const cls = "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-700 hover:border-droid-500/50 text-zinc-300 hover:text-droid-400 text-xs font-medium transition-colors";
  return (
    <div className="flex gap-2">
      {store && (
        <a href={store} target="_blank" rel="noopener noreferrer" aria-label={`${name} on Google Play`} className={cls}>
          <Smartphone className="w-3.5 h-3.5" /> Google Play
        </a>
      )}
      {github && (
        <a href={github} target="_blank" rel="noopener noreferrer" aria-label={`${name} source code`} className={cls}>
          <Github className="w-3.5 h-3.5" /> Code
        </a>
      )}
      {demo && (
        <a href={demo} target="_blank" rel="noopener noreferrer" aria-label={`${name} demo video`} className={cls}>
          <PlayCircle className="w-3.5 h-3.5" /> Demo
        </a>
      )}
    </div>
  );
}

type CaseStudy = (typeof CASE_STUDIES)[number];

function FeaturedStudy({ study }: { study: CaseStudy }) {
  return (
    <article className="glass-card rounded-3xl overflow-hidden">
      <div className="grid lg:grid-cols-2 items-center">
        <div className="p-6 md:p-10 space-y-5">
          <h3 className="text-3xl md:text-4xl font-extrabold text-white">{study.title}</h3>
          <p className="text-droid-300 font-medium">{study.tagline}</p>
          <ul className="space-y-3">
            {study.highlights.map((item) => (
              <li key={item} className="flex gap-3 text-zinc-200">
                <span className="mt-2 w-2 h-2 rounded-full bg-droid-500 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
          <Tags tags={study.tags} />
          <Links github={study.github} demo={study.demo} name={study.title} store={study.store} />
        </div>

        <div className="flex flex-wrap content-start justify-center items-start gap-4 px-4 pt-8 pb-12 bg-droid-500/10 h-full">
          {study.images.map((img, i) => (
            <div key={img.src} className={`phone w-[46%] max-w-[220px] ${i === 1 ? "mt-10" : ""}`}>
              <Image src={img.src} alt={img.alt} width={img.width} height={img.height} sizes="220px" className="block w-full h-auto" />
            </div>
          ))}
          {study.imageNote && <p className="w-full text-center text-xs text-zinc-400">{study.imageNote}</p>}
        </div>
      </div>

      <details className="border-t border-white/10 px-6 md:px-10 py-4">
        <summary className="cursor-pointer text-sm font-semibold text-droid-300">Read more: the problem, features and architecture</summary>
        <div className="grid md:grid-cols-2 gap-6 pt-5 pb-3">
          <div className="space-y-3">
            <p className="text-sm text-zinc-300 leading-relaxed">{study.problem}</p>
            <ul className="space-y-1.5">
              {study.built.map((item) => (
                <li key={item} className="flex gap-2 text-sm text-zinc-300">
                  <span className="text-droid-500 shrink-0">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-3">
            {study.architecture.map((part) => (
              <div key={part.layer} className="rounded-lg border border-zinc-800 bg-zinc-900/70 p-3">
                <p className="text-xs font-semibold text-droid-300">{part.layer}</p>
                <p className="mt-1 text-xs text-zinc-400 leading-relaxed">{part.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </details>
    </article>
  );
}

export function ProjectsSection() {
  return (
    <section id="work" className="py-16 px-4 md:px-6">
      <div className="max-w-5xl mx-auto">
        <PageHeading lead="Selected" accent="Work" note="The problem, what I built, and how it fits together." />

        <div className="space-y-8">
          {CASE_STUDIES.map((study) => study.highlights.length > 0 ? (
            <FeaturedStudy key={study.title} study={study} />
          ) : (
            <article key={study.title} className="glass-card rounded-2xl p-6 md:p-8 space-y-6">
              <header className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-1">
                  <h3 className="text-2xl font-bold text-zinc-100">{study.title}</h3>
                  <p className="text-droid-400 text-sm font-medium">{study.tagline}</p>
                </div>
                <Links github={study.github} demo={study.demo} name={study.title} />
              </header>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Problem</h4>
                  <p className="text-sm text-zinc-300 leading-relaxed">{study.problem}</p>
                  <h4 className="pt-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">What I built</h4>
                  <ul className="space-y-1.5">
                    {study.built.map((item) => (
                      <li key={item} className="flex gap-2 text-sm text-zinc-300">
                        <span className="text-droid-500 shrink-0">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-3">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">How it works</h4>
                  {study.architecture.map((part) => (
                    <div key={part.layer} className="rounded-lg border border-zinc-800 bg-zinc-900/70 p-3">
                      <p className="text-xs font-semibold text-droid-300">{part.layer}</p>
                      <p className="mt-1 text-xs text-zinc-400 leading-relaxed">{part.detail}</p>
                    </div>
                  ))}
                  <Tags tags={study.tags} />
                </div>
              </div>

              {study.images.length > 0 && (
                <div className="flex flex-wrap justify-center gap-4">
                  {study.images.map((img) => (
                    <Image
                      key={img.src}
                      src={img.src}
                      alt={img.alt}
                      width={img.width}
                      height={img.height}
                      sizes={img.width > img.height ? "(max-width: 768px) 100vw, 900px" : "220px"}
                      className={`h-auto rounded-xl border border-white/10 ${img.width > img.height ? "w-full" : "w-40 md:w-52"}`}
                    />
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>

        <h3 className="mt-12 mb-5 text-center text-xl font-semibold text-zinc-300">More projects</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          {OTHER_PROJECTS.map((project) => (
            <article key={project.title} className="glass-card rounded-xl p-5 flex flex-col gap-3">
              <h4 className="font-semibold text-zinc-100">{project.title}</h4>
              <p className="text-sm text-zinc-400 leading-relaxed">{project.description}</p>
              <Tags tags={project.tags} />
              <div className="mt-auto pt-1">
                <Links github={project.github} demo={project.demo} name={project.title} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
