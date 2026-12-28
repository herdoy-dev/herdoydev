import Link from "next/link";
import { Container } from "@/components/ui/section";
import { navItems, socialLinks, siteConfig } from "@/constants/site";
import { services } from "@/constants/services";

export function Footer() {
  return (
    <footer className="pb-8 pt-3">
      <Container>
        <div className="card grid gap-8 bg-white sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.2fr_1.2fr]">
          <div>
            <p className="font-display text-2xl font-bold">HerdoyDev</p>
            <p className="mt-2 text-sm">
              A full-stack engineering studio building web apps, mobile apps
              and AI solutions for startups and businesses.
            </p>
          </div>

          <FooterCol title="Site map">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link">
                  {item.label}
                </Link>
              </li>
            ))}
          </FooterCol>

          <FooterCol title="Services">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services#${s.slug}`} className="link">
                  {s.title}
                </Link>
              </li>
            ))}
          </FooterCol>

          <FooterCol title="Get in touch">
            <li>
              <Link href="/contact" className="link">
                Book a free consultation
              </Link>
            </li>
            {socialLinks.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  className="link break-all"
                  {...(href.startsWith("mailto:")
                    ? {}
                    : { target: "_blank", rel: "noopener noreferrer" })}
                >
                  {href.startsWith("mailto:") ? href.replace("mailto:", "") : label}
                </a>
              </li>
            ))}
          </FooterCol>
        </div>

        <p className="mt-5 text-center text-sm">
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.{" "}
          <Link href="/privacy" className="link">
            Privacy policy
          </Link>{" "}
          ·{" "}
          <Link href="/terms" className="link">
            Terms of use
          </Link>
        </p>
      </Container>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="card-title">{title}</h2>
      <ul className="mt-3 flex flex-col gap-1.5 text-sm">{children}</ul>
    </div>
  );
}
