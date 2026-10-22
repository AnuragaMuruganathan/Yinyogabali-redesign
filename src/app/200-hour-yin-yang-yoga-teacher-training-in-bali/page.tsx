import { getCourse } from "@/content/courses";
import { CoursePage } from "@/components/program/CoursePage";
import { pageMeta } from "@/lib/seo";

export const revalidate = 86400;

const course = getCourse("200-hour");

export const metadata = pageMeta({ title: course.seoTitle, description: course.description, path: course.path, image: course.hero[0], absolute: true });

export default function Page() {
  return <CoursePage course={course} />;
}
