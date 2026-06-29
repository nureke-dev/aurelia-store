import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-serif text-2xl font-semibold">Aurelia</p>
            <p className="mt-3 max-w-xs text-sm leading-6 text-muted">
              Considered goods for everyday life. Designed to be used, loved and
              kept for years.
            </p>
          </div>

          <FooterColumn
            title="Shop"
            links={[
              { label: "All products", href: "/products" },
              { label: "Audio", href: "/products?category=Audio" },
              { label: "Wearables", href: "/products?category=Wearables" },
              { label: "Home", href: "/products?category=Home" },
            ]}
          />
          <FooterColumn
            title="Company"
            links={[
              { label: "Our story", href: "/" },
              { label: "Sustainability", href: "/" },
              { label: "Careers", href: "/" },
              { label: "Press", href: "/" },
            ]}
          />
          <FooterColumn
            title="Support"
            links={[
              { label: "Shipping", href: "/" },
              { label: "Returns", href: "/" },
              { label: "Warranty", href: "/" },
              { label: "Contact", href: "/" },
            ]}
          />
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-sm text-muted sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p>
              © {new Date().getFullYear()} Aurelia. A portfolio project —
              payments are simulated.
            </p>
            <p>
              Developed by{" "}
              <span className="font-medium text-foreground">
                Nurbek Bakytbay
              </span>
            </p>
          </div>

          <a
            href="https://www.instagram.com/nbs.nur"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 font-medium text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              className="h-4 w-4"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
            @nbs.nur
          </a>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <p className="text-sm font-semibold">{title}</p>
      <ul className="mt-3 space-y-2.5 text-sm text-muted">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
