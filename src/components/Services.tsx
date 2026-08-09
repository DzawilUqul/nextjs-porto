import React from 'react'
import IconMapper from './ui/IconMapper';
import Section from './ui/Section';
import SectionHeading from './ui/SectionHeading';
import type { Service } from '@/types';
import { cn } from '@/lib/utils';

interface ServicesProps {
  services: Service[];
}

const Services: React.FC<ServicesProps> = ({ services }) => {
  return (
    <Section id="services" className="pt-4 lg:pt-8">
      <SectionHeading
        kicker="01 — What I do"
        title="Services I offer"
        description="Four focus areas where I turn ideas into working, well-crafted solutions."
      />

      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {services.map((service, index) => (
          <li
            key={index}
            className="group relative rounded-2xl border border-slate-300 bg-white p-7 shadow-card
              transition-all duration-300 hover:-translate-y-1.5 hover:border-violet-400
              hover:shadow-[0_18px_40px_-16px_rgba(124,58,237,0.35)]"
          >
            {/* index watermark */}
            <span className="absolute top-5 right-6 font-primary text-2xl tracking-wider text-slate-300 group-hover:text-violet-400 transition-colors">
              {String(index + 1).padStart(2, "0")}
            </span>

            <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-violet-50 text-violet-600 group-hover:bg-violet-600 group-hover:text-white transition-colors duration-300">
              <IconMapper name={service.iconName} size={22} className="text-current" />
            </div>

            <h3 className="mb-2 text-[17px] font-semibold text-foreground">{service.title}</h3>
            <p className={cn("text-sm leading-relaxed text-slate-500")}>{service.description}</p>
            <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r from-violet-600 to-sky-400 group-hover:w-full transition-all duration-500 rounded-full" />
          </li>
        ))}
      </ul>
    </Section>
  );
};

export default Services;