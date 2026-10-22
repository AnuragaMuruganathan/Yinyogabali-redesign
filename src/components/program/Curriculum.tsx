import Image from "next/image";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { ClipReveal, SplitHeading } from "@/components/ui/Motion";

export function Curriculum({
  modules,
  image,
  curriculumUrl,
}: {
  modules: { title: string; items: string[] }[];
  image: string;
  curriculumUrl?: string;
}) {
  return (
    <section id="curriculum" className="section bg-sand-soft">
      <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-40">
            <SplitHeading className="h2 text-sage-deep">Curriculum</SplitHeading>
            <p className="lead mt-5 max-w-md">Techniques, training and practice — traditional roots, modern understanding.</p>
            {curriculumUrl && (
              <div className="mt-7">
                <Button href={curriculumUrl} variant="outline">
                  Download Curriculum
                </Button>
              </div>
            )}
            <ClipReveal className="relative mt-8 hidden aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] lg:block">
              <Image src={image} alt="" fill sizes="40vw" className="object-cover" />
            </ClipReveal>
          </div>
        </div>
        <div className="lg:col-span-7">
          <Accordion
            items={modules.map((m, i) => ({
              q: `${String(i + 1).padStart(2, "0")}  ${m.title}`,
              a: (
                <ul className="grid gap-2">
                  {m.items.map((it) => (
                    <li key={it} className="flex gap-3">
                      <span aria-hidden="true" className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-sage" />
                      {it}
                    </li>
                  ))}
                </ul>
              ),
            }))}
          />
        </div>
      </div>
    </section>
  );
}
