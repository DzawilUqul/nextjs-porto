import Img from "@/components/ui/Img";
import type { AboutContent } from "@/types";

export default function About({ about }: { about: AboutContent }) {
  return (
    <section id="about" aria-labelledby="about-title" className="py-16 lg:py-24">
      <div className="container grid gap-10 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:gap-16">
        <div className="relative aspect-square max-h-[30rem] w-full self-start overflow-hidden rounded-swatch bg-violet-100">
          <Img
            src={about.image}
            alt={`Portrait of ${about.title.replace(/^I['’]m\s+/i, "")}`}
            fill
            sizes="(max-width: 1024px) 100vw, 480px"
            className="object-contain object-bottom"
          />
        </div>
        <div>
          <h2 id="about-title" className="title">
            {about.title}
          </h2>
          <div className="post-text mt-6">
            {about.paragraphs.map((text, i) => (
              <p key={i}>{text}</p>
            ))}
          </div>
          {about.facts.length > 0 && (
            <dl className="mt-8 grid gap-x-10 gap-y-4 border-t pt-6 sm:grid-cols-[repeat(3,auto)] sm:justify-start">
              {about.facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-[15px] text-soft">{fact.label}</dt>
                  <dd className="font-semibold [overflow-wrap:anywhere]">
                    {/^\S+@\S+\.\S+$/.test(fact.value) ? (
                      <a href={`mailto:${fact.value}`} className="underline-offset-4 hover:underline">
                        {fact.value}
                      </a>
                    ) : (
                      fact.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>
    </section>
  );
}
