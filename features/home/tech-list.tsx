import { techStack } from "@/constants/content";
import { Card } from "@/components/ui/card";

/** Side box listing the technologies used across projects. */
export function TechList() {
  return (
    <section aria-labelledby="tech-heading">
      <Card color="teal">
        <h2 id="tech-heading" className="card-title mb-3">
          Tool box
        </h2>
        <ul className="flex flex-wrap gap-1.5">
          {techStack.map((tech) => (
            <li key={tech.name} className="chip">
              {tech.name}
            </li>
          ))}
        </ul>
      </Card>
    </section>
  );
}
