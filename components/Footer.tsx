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

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-sm text-muted sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Aurelia. Crafted for demonstration.</p>
          <p>A portfolio project — payments are simulated.</p>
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
