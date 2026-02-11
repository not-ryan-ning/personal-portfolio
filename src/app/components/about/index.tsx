import { ExperienceSection } from "./ExperienceSection";
import { ProjectSection } from "./ProjectSection";
import { CurrentSection } from "./CurrentSection";

export function About() {
  return (
    <section className="space-y-8">
      <ExperienceSection />
      <ProjectSection />
      <CurrentSection />
    </section>
  );
}
