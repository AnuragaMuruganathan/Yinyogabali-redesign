import { CreditCard, Landmark } from "lucide-react";
import { courses } from "@/content/courses";
import { depositRate, payment } from "@/content/policy";
import { usd } from "@/lib/dates";
import { whatsappUrl } from "@/lib/whatsapp";
import { Button } from "./Button";
import { CopyButton } from "./CopyButton";
import { WhatsAppIcon } from "./BrandIcons";
import { Reveal, SplitHeading } from "./Motion";

const pct = `${Math.round(depositRate * 100)}%`;
const deposit = (fee: number) => usd(Math.round(fee * depositRate));

export function PaymentMethods() {
  return (
    <section className="section bg-sand-soft">
      <div className="container-x">
        <SplitHeading className="h2 mb-8 text-sage-deep md:mb-10">How to pay</SplitHeading>
        <Reveal stagger={0.1} className="grid gap-3 lg:grid-cols-12">
          <article className="flex flex-col gap-6 rounded-[var(--radius-card)] bg-sage-deep p-7 text-cream md:p-10 lg:col-span-5">
            <div>
              <CreditCard className="size-8" strokeWidth={1.2} aria-hidden="true" />
              <h3 className="h3 mt-6">Deposit with PayPal</h3>
              <p className="mt-3 text-lg text-cream/85">
                The quickest way to secure your place: a {pct} deposit of your course fee.
              </p>
            </div>
            {/* Standard course fees from courses.ts; batch-specific prices may differ. */}
            <table className="w-full text-left text-base">
              <caption className="sr-only">{pct} deposit by course and room</caption>
              <thead>
                <tr className="label text-cream/70">
                  <th scope="col" className="pb-2 font-medium">Course</th>
                  <th scope="col" className="pb-2 pl-4 text-right font-medium">Shared</th>
                  <th scope="col" className="pb-2 pl-4 text-right font-medium">Private</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cream/15 border-t border-cream/15">
                {/* One row per course length, priced from its most recent batch. */}
                {courses.flatMap((c) =>
                  c.batchGroups.map((g) => {
                    const fee = g.batches.at(-1) ?? c.fees;
                    return (
                      <tr key={g.label}>
                        <th scope="row" className="py-2.5 pr-3 font-normal">
                          {g.label}
                        </th>
                        <td className="figures py-2.5 pl-4 text-right">{deposit(fee.shared)}</td>
                        <td className="figures py-2.5 pl-4 text-right">{deposit(fee.private)}</td>
                      </tr>
                    );
                  }),
                )}
              </tbody>
            </table>
            <p className="text-base text-cream/75">Your exact deposit is {pct} of the fee for your chosen dates and room.</p>
            <div>
              <Button href={payment.paypalUrl} variant="light">
                Pay Deposit
              </Button>
            </div>
          </article>
          <article className="self-start rounded-[var(--radius-card)] bg-cream p-7 md:p-10 lg:col-span-7">
            <Landmark className="size-8 text-sage-deep" strokeWidth={1.2} aria-hidden="true" />
            <h3 className="h3 mt-6 text-ink">Bank transfer</h3>
            {/* -mx-4 lines the cell text up with the heading; the cell padding stays for the dividers. */}
            <dl className="-mx-4 mt-6 grid gap-px overflow-hidden rounded-2xl bg-earth/10 sm:grid-cols-2">
              {payment.bank.map((b) => (
                <div key={b.label} className="flex items-center justify-between gap-3 bg-cream p-4 last:sm:col-span-2">
                  <div className="min-w-0">
                    <dt className="label text-clay">{b.label}</dt>
                    <dd className={`mt-1 select-all text-ink ${"copy" in b ? "figures text-lg tracking-[0.06em]" : "text-xl"}`}>{b.value}</dd>
                  </div>
                  {"copy" in b && <CopyButton value={b.value} label={b.label} />}
                </div>
              ))}
            </dl>
          </article>
        </Reveal>
        <div className="mt-3 grid gap-3 lg:grid-cols-12">
          <ul className="grid gap-2 rounded-[var(--radius-card)] bg-cream p-7 text-lg lg:col-span-5">
            {payment.notes.map((n) => (
              <li key={n} className="flex gap-3">
                <span aria-hidden="true" className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-sage" />
                {n}
              </li>
            ))}
          </ul>
          <div className="flex flex-col items-start gap-4 rounded-[var(--radius-card)] bg-sand p-7 lg:col-span-7">
            <p className="text-lg text-ink">
              <span className="label mb-2 block text-clay">After you pay</span>
              Send your receipt on WhatsApp and we&rsquo;ll confirm your place within a day.
            </p>
            <Button href={whatsappUrl("Hi! Here is my deposit receipt.")} icon={<WhatsAppIcon className="size-4" />}>
              Send Receipt
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
