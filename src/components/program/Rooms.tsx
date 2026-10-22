import Image from "next/image";
import { facilities, rooms } from "@/content/courses";
import { Reveal, SplitHeading } from "@/components/ui/Motion";
import { usd } from "@/lib/dates";

export function Rooms({ fees }: { fees?: { private: number; shared: number } }) {
  return (
    <section id="stay" className="section">
      <div className="container-x">
        <div className="mb-8 grid gap-4 md:mb-10 md:grid-cols-2 md:items-end">
          <SplitHeading className="h2 text-sage-deep">Accommodation &amp; food</SplitHeading>
          <p className="lead max-w-md">
            Three sattvic meals a day — tell us about any dietary needs before you arrive.
          </p>
        </div>
        <Reveal stagger={0.1} className="grid gap-3 md:grid-cols-2">
          {rooms.map((room, ri) => (
            <article key={room.name} className="overflow-hidden rounded-[var(--radius-card)] bg-sand-soft">
              <div className="grid h-[320px] grid-cols-3 grid-rows-2 gap-1 md:h-[380px]">
                {room.images.map((src, i) => (
                  <div key={src} className={`relative overflow-hidden ${i === 0 ? "col-span-2 row-span-2" : ""}`}>
                    <Image src={src} alt={i === 0 ? room.name : ""} fill sizes={i === 0 ? "(min-width: 768px) 33vw, 66vw" : "(min-width: 768px) 16vw, 33vw"} className="object-cover" />
                  </div>
                ))}
              </div>
              <div className="flex items-end justify-between gap-6 p-6 md:p-8">
                <div>
                  <h3 className="h3 text-ink">{room.name}</h3>
                  <p className="mt-2 text-lg">{room.note}</p>
                </div>
                {fees && (
                  <p className="shrink-0 text-right">
                    <span className="label block text-clay">Total from</span>
                    <span className="text-3xl tabular-nums text-ink">{usd(ri === 0 ? fees.private : fees.shared)}</span>
                  </p>
                )}
              </div>
            </article>
          ))}
        </Reveal>
        <Reveal as="ul" stagger={0.03} className="mt-3 flex flex-wrap gap-2">
          {facilities.map((f) => (
            <li key={f} className="chip text-earth">
              {f}
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
