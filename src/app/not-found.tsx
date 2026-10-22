import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { courses } from "@/content/courses";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink text-cream">
      <Image src="/images/courses/IMG_3673.jpg" alt="" fill priority sizes="100vw" className="object-cover opacity-70" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-ink/40" />
      <div className="container-x relative pb-16 pt-40">
        <h1 className="display">Page not found</h1>
        <p className="lead mt-5 max-w-xl text-cream/85">Take a breath — this page has moved or no longer exists.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/" variant="light">
            Back to Home
          </Button>
          <Button href="/blog/" variant="ghost-light">
            Read the Blog
          </Button>
        </div>
        <nav aria-label="Our trainings" className="mt-10 border-t border-cream/20 pt-6">
          <p className="label text-cream/70">Or explore a training</p>
          <ul className="mt-3 flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:gap-x-8">
            {courses.map((c) => (
              <li key={c.slug}>
                <Link href={c.path} className="group inline-flex items-center gap-2 py-2 text-xl transition-colors hover:text-sand">
                  {c.name}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" strokeWidth={1.6} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
