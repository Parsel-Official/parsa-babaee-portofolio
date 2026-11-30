import Link from "next/link";

const links = [
  { label: "خانه", href: "/" },
  { label: "گالری", href: "#gallery" },
  { label: "درباره من", href: "#about" },
  { label: "نمونه‌کارها", href: "#portfolio" },
  { label: "خدمات", href: "#services" },
  { label: "تجربه‌ها", href: "#experience" },
  { label: "تماس", href: "#contact" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60">
      <div className="container-site py-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <Link
              href="/"
              className="text-lg font-bold tracking-tight"
            >
              Parsa Babaee
            </Link>

            <p className="mt-2 text-sm text-muted-foreground">
              Personal Portfolio
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-6 gap-y-3">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-8 border-t border-border/50 pt-6">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} .Parsa Babaee. All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
}