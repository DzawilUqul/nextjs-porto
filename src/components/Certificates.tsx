import Marquee from "react-fast-marquee";
import Image from "next/image";
import Section from "./ui/Section";
import SectionHeading from "./ui/SectionHeading";
import type { CertificateEntry } from "@/types";

interface CertificatesProps {
  certificates: CertificateEntry[];
}

const Certificates: React.FC<CertificatesProps> = ({ certificates }) => {
  if (certificates.length === 0) return null;

  return (
    <Section id="certificates" className="pt-4 lg:pt-8 overflow-hidden">
      <SectionHeading
        kicker="03 — Credentials"
        title="Certificates & achievements"
        description="Continuous learning has always been part of my journey — here are some highlights."
      />

      <div className="mask-fade-x">
        <Marquee speed={20} play={true} pauseOnHover gradient={false}>
          {certificates.map((certificate, index) => (
            <div
              key={index}
              className="group mx-4 w-[260px] shrink-0 rounded-2xl border border-slate-100 bg-white p-3 shadow-card
                transition-all duration-300 hover:-translate-y-1 hover:border-violet-200"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-slate-50">
                <Image
                  width={400}
                  height={300}
                  alt={certificate.name}
                  src={certificate.src}
                  className="object-contain w-full h-full transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <p className="mt-3 px-1 text-center text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                {certificate.name}
              </p>
            </div>
          ))}
        </Marquee>
      </div>
    </Section>
  );
};

export default Certificates;