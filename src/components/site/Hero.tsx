import Link from "next/link";
import Img from "@/components/ui/Img";
import { KnitPanel } from "@/components/knit/Knit";
import type { HeroContent, HeroStat } from "@/types";

const list = new Intl.ListFormat("en", { style: "long", type: "conjunction" });

/** Older content points buttons at sections by id, which may since have moved. */
const target = (value: string | undefined, fallback: string) => {
  const v = value?.trim();
  if (!v) return fallback;
  if (/^#works?$/.test(v)) return "/works";
  return v;
};

export default function Hero({ hero, stats }: { hero: HeroContent; stats: HeroStat[] }) {
  const words = (hero.words ?? []).filter(Boolean);
  const headline = `${hero.title} ${list.format(words)}`.trim();

  return (
    <section className="relative overflow-hidden border-b">
      <div className="container grid lg:min-h-[min(46rem,calc(100vh-4rem))] lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:gap-16">
        <div className="flex flex-col justify-center py-12 lg:py-16">
          <h1 className="display">{headline}</h1>
          <p className="mt-6 max-w-[54ch] text-lg text-soft lg:text-xl lg:leading-relaxed">{hero.subtitle}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href={target(hero.secondaryCta?.target, "/works")} className="btn btn-primary">
              {hero.secondaryCta?.label || "View my work"}
            </Link>
            <Link href={target(hero.primaryCta?.target, "/#contact")} className="btn btn-quiet">
              {hero.primaryCta?.label || "Contact me"}
            </Link>
          </div>
          {hero.kicker && <p className="mt-5 text-soft">{hero.kicker}</p>}

          {stats.length > 0 && (
            <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t pt-6">
              {stats.map((stat) => (
                <div key={stat.label} className="flex items-baseline gap-2.5">
                  <dt className="order-2 text-[15px] text-soft">{stat.label}</dt>
                  <dd className="order-1 font-display text-3xl font-extrabold leading-none">
                    {stat.value}
                    {stat.suffix}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>

        {/* The panel runs past the container to the edge of the window. */}
        <div className="relative -mx-5 h-[26rem] md:-mx-8 lg:mx-0 lg:h-auto">
          <div className="absolute inset-y-0 left-0 right-0 animate-knit lg:right-[min(-2rem,calc(37.5rem-50vw))]">
            <KnitPanel />
          </div>
          <div className="absolute inset-x-0 bottom-0 top-8 lg:top-12">
            <Img
              src={hero.image}
              alt={hero.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 560px"
              className="object-contain object-bottom"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
