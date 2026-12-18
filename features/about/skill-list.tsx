import { skillGroups } from "@/constants/content";
import { Card, cycleColor } from "@/components/ui/card";

/** Skills as plain grouped lists, one card per area. */
export function SkillList() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {skillGroups.map((group, i) => (
        <Card key={group.category} color={cycleColor(i + 2)} title={group.category} titleAs="h3">
          <ul className="flex flex-wrap gap-1.5">
            {group.skills.map((skill) => (
              <li key={skill.name} className="chip max-w-full rounded-xl [overflow-wrap:anywhere]">
                {skill.name}
              </li>
            ))}
          </ul>
        </Card>
      ))}
    </div>
  );
}
