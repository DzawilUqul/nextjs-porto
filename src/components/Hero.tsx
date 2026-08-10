"use client";
import React from "react";
import { TypeAnimation } from "react-type-animation";
import { Link as ScrollLink } from "react-scroll";
import Image from "next/image";
import Marquee from "react-fast-marquee";
import RotatingShape from "./RotatingShape";
import StatsItem from "./Stats/StatsItem";
import Container from "@/components/ui/Container";
import type { HeroContent, HeroStat, Skill } from "@/types";

interface HeroProps {
  hero: HeroContent;
  stats: HeroStat[];
  skills: Skill[];
}

const Hero: React.FC<HeroProps> = ({ hero, stats, skills }) => {
  const typeSequence = hero.words.flatMap((word) => [word, 1800]);

  return (
    <section id="home" className="relative overflow-hidden pt-28 lg:pt-20 pb-10 lg:pb-16">
      {/* soft background shapes */}
      <div
        aria-hidden
        className="absolute -top-32 -right-40 w-[520px] h-[520px] rounded-full bg-violet-200/40 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden
        className="absolute top-72 -left-56 w-[460px] h-[460px] rounded-full bg-sky-100/60 blur-3xl pointer-events-none"
      />

      <Container className="relative">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-14 lg:gap-10">
          {/* ── Copy ── */}
          <div className="text-center lg:text-left">
            <p className="inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-medium text-slate-600 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-500 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-violet-600" />
              </span>
              {hero.kicker}
            </p>

            <h1 className="h1 mt-6">
              <span className="text-slate-400">{hero.title}</span>
              <br />
              <span className="text-violet-600">
                <TypeAnimation
                  preRenderFirstString={true}
                  sequence={typeSequence}
                  speed={{ type: "keyStrokeDelayInMs", value: 140 }}
                  repeat={Infinity}
                  wrapper="span"
                  cursor={true}
                  className="typing-term"
                />
              </span>
            </h1>

            <p className="lead mt-6 max-w-xl mx-auto lg:mx-0">{hero.subtitle}</p>

            <div className="mt-9 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <ScrollLink to="contact" smooth={true} duration={700} offset={-72}>
                <button className="btn btn-accent">{hero.primaryCta.label}</button>
              </ScrollLink>
              <ScrollLink to="works" smooth={true} duration={700} offset={-72}>
                <button className="btn btn-outline">{hero.secondaryCta.label}</button>
              </ScrollLink>
            </div>

            {/* Stats */}
            {stats.length > 0 && (
              <div className="mt-12 grid grid-cols-3 max-w-md mx-auto lg:mx-0 divide-x divide-slate-200">
                {stats.map((stat, index) => (
                  <StatsItem
                    key={index}
                    endCountNumber={stat.value}
                    endCountText={stat.suffix}
                    text={stat.label}
                  />
                ))}
              </div>
            )}
          </div>

          {/* ---------- Visual ---------- */}
          <div className="relative hidden lg:flex justify-end">
            <div className="relative w-full max-w-[430px]">
            {/* <div className="absolute w-full h-full bg-red-400 rounded-[2.5rem] bg-gradient-to-br from-violet-500 to-sky-400 opacity-20 blur-xl" /> */}
              <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden bg-gradient-to-br from-violet-100 via-white to-sky-50 border border-slate-200/60 shadow-card">
                <Image
                  src={hero.image}
                  alt={hero.imageAlt}
                  fill
                  priority
                  quality={100}
                  className="object-contain"
                  sizes="(max-width: 1024px) 0px, 430px"
                />
              </div>

              {/* floating accent chips */}
              <div
                className="absolute -left-10 bottom-56 w-14 h-14 opacity-70"
                data-scroll data-scroll-speed="0.2"
              >
                <RotatingShape
                  content={<span className="block h-7 w-7 rounded-full bg-violet-500/20 border border-violet-400/40" />}
                  direction="right"
                  duration={6}
                />
              </div>
              <div
                className="absolute -right-8 top-14 w-16 h-16 opacity-80"
                data-scroll data-scroll-speed="0.15"
              >
                <RotatingShape
                  content={<span className="block h-5 w-5 rounded-md bg-sky-400/30 border border-sky-300/50" />}
                  direction="left"
                  duration={5}
                />
              </div>
            </div>
          </div>
        </div>

        {/* ── Skills marquee strip ── */}
        {skills.length > 0 && (
          <div className="mt-20 border-y border-slate-100 py-7 mask-fade-x">
            <Marquee speed={20} play={true} pauseOnHover gradient={false}>
              {skills.map((skill, index) => (
                <div key={index} className="flex items-center gap-5 mx-6">
                  <Image
                    width={30}
                    height={30}
                    alt={skill.name}
                    src={skill.src}
                    className="h-7 w-auto opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all"
                  />
                  <span className="text-sm text-slate-400">{skill.name}</span>
                </div>
              ))}
            </Marquee>
          </div>
        )}
      </Container>
    </section>
  );
};

export default Hero;