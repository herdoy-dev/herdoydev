import { Card } from "@/components/ui/card";
import { stats } from "@/constants/content";
import type { Stat } from "@/types";

export function formatStat(stat: Stat) {
  return `${stat.prefix ?? ""}${stat.value.toLocaleString("en-US")}${stat.suffix ?? ""}`;
}

/** Side box with the figures as plain text. */
export function Stats() {
  return (
    <section aria-labelledby="stats-heading">
      <Card color="pink">
        <h2 id="stats-heading" className="card-title mb-2">
          By the numbers
        </h2>
        <dl>
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col-reverse border-t-2 border-ink py-2 first:border-t-0"
            >
              <dt className="text-sm">{stat.label}</dt>
              <dd className="font-display text-3xl font-bold leading-tight">
                {formatStat(stat)}
              </dd>
            </div>
          ))}
        </dl>
      </Card>
    </section>
  );
}
