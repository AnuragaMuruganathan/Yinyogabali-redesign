"use client";

import { useSearchParams } from "next/navigation";
import { resolveProgram } from "@/lib/programs";
import { retreats } from "@/content/retreats";

/** Hero lead for the programme in `?course=`, so retreat guests aren't greeted as trainees. */
export function ApplyLead({ training }: { training: string }) {
  const params = useSearchParams();
  const id = resolveProgram(params.get("course"), params.get("date"));
  return retreats.some((r) => r.slug === id) ? "Reserve your retreat place — it takes two minutes." : training;
}
