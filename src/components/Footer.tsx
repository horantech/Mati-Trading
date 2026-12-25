import Link from "next/link";
import { Logo, Mark } from "./Logo";
import { href, type Locale } from "@/lib/i18n";
import type { Dict } from "@/lib/dictionaries";
import { divisionPath, divisionSlugs } from "@/content/divisions";
import { site } from "@/lib/site";

export function Footer({ locale, t }: { locale: Locale; t: Dict }) {
  const year = new Date().getFullYear();
  const pages = [
    { label: t.nav.home, path: "/" },
    { label: t.nav.about, path: "/about" },
    { label: t.nav.divisions, path: "/divisions" },
    { label: t.nav.contact, path: "/contact" },
  ];
  const socials = Object.entries(site.social).filter(([, url]) => url);

  return (
    <footer className="grain relative overflow-hidden border-t border-accent/15 bg-coal-950 text-ivory">
      {/* oversized watermark mark */}
      <Mark stairs="currentColor" className="pointer-events-none absolute -right-24 -bottom-24 w-[46rem] max-w-none text-white opacity-[0.03]" />

      <div className="container-x relative pt-20 pb-10 md:pt-28">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p lang="en">
              <Logo variant="light" className="h-16 md:h-20" />
              <span className="sr-only">{site.name}</span>
            </p>
            <p className="mt-8 max-w-sm font-display text-2xl leading-snug text-ivory/90 text-balance font-extrabold tracking-tight">{t.footer.tagline}</p>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h2 className="eyebrow text-accent">{t.footer.explore}</h2>
              <ul className="mt-5 space-y-3">
                {pages.map((p) => (
                  <li key={p.path}>
                    <Link href={href(locale, p.path)} className="text-sm text-ivory/70 transition-colors hover:text-accent-light">
                      {p.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="eyebrow text-accent">{t.footer.divisions}</h2>
              <ul className="mt-5 space-y-3">
                {divisionSlugs.map((slug) => (
                  <li key={slug}>
                    <Link href={href(locale, divisionPath(slug))} className="text-sm text-ivory/70 transition-colors hover:text-accent-light">
                      {t.divisions.items[slug].name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="eyebrow text-accent">{t.footer.contact}</h2>
              <ul className="mt-5 space-y-3 text-sm text-ivory/70">
                <li>{site.contact.address[locale]}</li>
                {site.contact.emails.map((email) => (
                  <li key={email}>
                    <a href={`mailto:${email}`} className="break-all transition-colors hover:text-accent-light">
                      {email}
                    </a>
                  </li>
                ))}
                {site.contact.phones.map((phone) => (
                  <li key={phone}>
                    <a href={`tel:${phone.replace(/\s/g, "")}`} className="whitespace-nowrap transition-colors hover:text-accent-light">
                      {phone}
                    </a>
                  </li>
                ))}
              </ul>
              {socials.length > 0 && (
                <ul className="mt-6 flex gap-4 text-xs tracking-widest text-accent uppercase">
                  {socials.map(([name, url]) => (
                    <li key={name}>
                      <a href={url} target="_blank" rel="noopener noreferrer" className="hover:text-accent-light">
                        {name}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        <div className="hairline mt-20 opacity-40" />
        <div className="mt-8 flex flex-col gap-3 text-xs text-ivory/45 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.name}. {t.footer.rights}
          </p>
          <p>{t.footer.credit}</p>
        </div>
      </div>
    </footer>
  );
}
