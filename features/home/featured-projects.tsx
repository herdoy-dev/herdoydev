import { Section, Container, SectionHeading } from "@/components/ui/section";
import { ProjectCard } from "@/components/shared/project-card";
import { ButtonLink } from "@/components/ui/button";
import { cycleColor } from "@/components/ui/card";
import { featuredProjects } from "@/constants/projects";

export function FeaturedProjects() {
  return (
    <Section id="work">
      <Container>
        <div className="flex flex-col gap-3 px-1 py-3 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            title="Selected work"
            description="Products I have designed, built and run in production."
          />
          <ButtonLink href="/portfolio" variant="secondary" className="shrink-0">
            All projects
          </ButtonLink>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.slice(0, 6).map((project, i) => (
            <li key={project.slug}>
              <ProjectCard project={project} color={cycleColor(i + 1)} />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
