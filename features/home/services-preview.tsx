import Link from "next/link";
import { Section, Container, SectionHeading } from "@/components/ui/section";
import { ServiceCard } from "@/components/shared/service-card";
import { Card, cycleColor } from "@/components/ui/card";
import { services } from "@/constants/services";

export function ServicesPreview() {
  return (
    <Section id="services">
      <Container>
        <div className="panel">
          <SectionHeading
            title="What I build"
            description="Product engineering from first scope to launch. Take one discipline or combine several into a full build."
          />
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <li key={service.slug}>
                <ServiceCard service={service} color={cycleColor(i)} />
              </li>
            ))}
            <li className="sm:col-span-2 lg:col-span-3">
              <Card
                color="white"
                className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <h3 className="card-title">Not sure what you need?</h3>
                  <p className="mt-1 text-sm">
                    Book a free consultation and we will scope it together.
                  </p>
                </div>
                <Link href="/contact" className="link shrink-0">
                  Book a free consultation
                </Link>
              </Card>
            </li>
          </ul>
        </div>
      </Container>
    </Section>
  );
}
