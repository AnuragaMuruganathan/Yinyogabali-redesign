import { getRetreat } from "@/content/retreats";
import { RetreatPage } from "@/components/program/RetreatPage";
import { pageMeta } from "@/lib/seo";

export const revalidate = 86400;

const retreat = getRetreat("mindfulness");

export const metadata = pageMeta({ title: retreat.seoTitle, description: retreat.description, path: retreat.path, image: retreat.hero[0], absolute: true });

export default function Page() {
  return <RetreatPage retreat={retreat} />;
}
