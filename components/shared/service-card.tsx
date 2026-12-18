import Link from "next/link";
import { Card, type CardColor } from "@/components/ui/card";
import type { Service } from "@/types";

export function ServiceCard({
  service,
  color = "white",
  href,
}: {
  service: Service;
  color?: CardColor;
  href?: string;
}) {
  const link = href ?? `/services#${service.slug}`;
  return (
    <Card color={color} className="flex h-full flex-col">
      <h3 className="card-title">{service.title}</h3>
      <p className="mt-2 text-sm">{service.description}</p>
      <ul className="mt-3 flex flex-1 flex-wrap content-start gap-1.5">
        {service.features.slice(0, 4).map((f) => (
          <li key={f} className="chip">
            {f}
          </li>
        ))}
      </ul>
      <p className="mt-4">
        <Link href={link} className="link" aria-label={`${service.title}: service details`}>
          Service details
        </Link>
      </p>
    </Card>
  );
}
