import { navLinks, STUDIO } from "@/data/site";

const Footer = () => (
  <footer className="border-t border-border py-12">
    <div className="container flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
      <a href="#top" className="inline-block self-start py-2 font-display text-2xl tracking-wide">
        {STUDIO}
      </a>
      <nav aria-label="Footer">
        <ul className="-ml-2 flex flex-wrap gap-x-2">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="inline-block px-2 py-3 text-sm text-muted-foreground transition-colors hover:text-foreground">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
    <div className="container mt-8 flex flex-col gap-2 text-sm text-muted-foreground md:flex-row md:justify-between">
      <p>© {new Date().getFullYear()} {STUDIO} Interior Photography</p>
      <p>Portfolio project · the studio is fictional</p>
    </div>
  </footer>
);

export default Footer;
