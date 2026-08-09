import React from 'react'
import Image from 'next/image'
import Section from './ui/Section';
import SectionHeading from './ui/SectionHeading';
import type { AboutContent } from '@/types';

interface AboutProps {
  about: AboutContent;
  index?: string;
}

const About: React.FC<AboutProps> = ({ about }) => {
  return (
    <Section id="about">
      <SectionHeading
        kicker="02 — About me"
        title="Building creative tech, one project at a time."
        description={about.roleLine}
      />

      <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-14 items-center">
        {/* Portrait */}
        <div className="relative mx-auto w-full max-w-[400px]">
          <div className="absolute -left-5 -top-5 h-40 w-40 rounded-3xl bg-violet-100 -z-10" />
          <div className="absolute -right-4 -bottom-4 h-28 w-28 rounded-full bg-sky-100 -z-10" />
          <div className="relative rounded-3xl border border-slate-100 bg-gradient-to-b from-violet-50/60 to-white overflow-hidden aspect-[4/5] shadow-card">
            <Image
              src={about.image}
              alt={about.title}
              fill
              priority
              quality={100}
              className="object-contain"
              sizes="(max-width: 1024px) 400px, 45vw"
            />
          </div>
          {/* small floating tag */}
          <div className="absolute -bottom-5 left-8 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-card">
            <span className="text-violet-600">●</span> Open to opportunities
          </div>
        </div>

        {/* Copy + facts */}
        <div>
          <h3 className="mb-4 text-2xl font-bold text-foreground">{about.title}</h3>
          <div className="space-y-4">
            {about.paragraphs.map((paragraph, index) => (
              <p key={index} className="text-[15px] leading-relaxed text-slate-600">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Facts */}
          <dl className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {about.facts.map((fact, index) => (
              <div
                key={index}
                className="rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3.5
                  transition-colors hover:border-violet-200 hover:bg-violet-50/50"
              >
                <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                  {fact.label}
                </dt>
                <dd className="mt-1 text-sm font-medium text-foreground truncate">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap gap-4 items-center">
            <a href="#contact" className="btn btn-accent">
              Let&apos;s talk
            </a>
            <a
              href="#work"
              className="text-sm font-semibold text-violet-600 hover:text-violet-700 underline-offset-4 hover:underline"
            >
              Or explore my work →
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default About;