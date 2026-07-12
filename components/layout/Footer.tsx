import Link from "next/link";
import { Zap, Linkedin, Instagram, Youtube, Twitter } from "lucide-react";
import { NAV_LINKS, SERVICES, CONTACT_INFO } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 bg-navy/40">
      {/* Hazard accent line — the "voltage label" signature */}
      <div className="h-1 w-full bg-hazard opacity-70" aria-hidden />

      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-4 lg:px-10 lg:py-20">
        {/* Brand */}
        <div>
          <Link href="/" className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-volt text-ink">
              <Zap size={20} strokeWidth={2.5} />
            </span>
            <span className="font-display text-lg font-bold">
              TRIO<span className="text-volt">PLUS</span>AUTOMATION
            </span>
          </Link>
          <p className="mt-5 text-sm leading-relaxed text-muted">
            Powering Industry. Automating the Future. Professional electrical
            engineering and industrial automation for facilities that cannot
            afford downtime.
          </p>
          <div className="mt-6 flex gap-3">
            {[
              { icon: Linkedin, label: "LinkedIn" },
              { icon: Instagram, label: "Instagram" },
              { icon: Youtube, label: "YouTube" },
              { icon: Twitter, label: "X (Twitter)" },
            ].map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 text-muted transition-all hover:border-volt hover:text-volt hover:shadow-glow-sm"
              >
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-amber">
            Quick Links
          </h3>
          <ul className="mt-5 space-y-3">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-sm text-muted transition-colors hover:text-volt"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-amber">
            Services
          </h3>
          <ul className="mt-5 space-y-3">
            {SERVICES.slice(0, 7).map((s) => (
              <li key={s.slug}>
                <Link
                  href="/services"
                  className="text-sm text-muted transition-colors hover:text-volt"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-amber">
            Newsletter
          </h3>
          <p className="mt-5 text-sm text-muted">
            Engineering insights and project news. No spam — a few emails a
            year.
          </p>
          <form className="mt-5 flex gap-2" action="#">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              placeholder="you@company.com"
              className="w-full rounded-lg border border-white/15 bg-ink/60 px-4 py-2.5 text-sm text-white placeholder:text-muted/60 focus:border-volt focus:outline-none"
            />
            <button type="submit" className="btn-primary !px-4 !py-2.5">
              Join
            </button>
          </form>
          <p className="mt-6 text-sm text-muted">{CONTACT_INFO.address}</p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-xs text-muted md:flex-row lg:px-10">
          <p>© {year} TRIOPLUSAUTOMATION. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="transition-colors hover:text-volt">
              Privacy Policy
            </Link>
            <Link href="#" className="transition-colors hover:text-volt">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
