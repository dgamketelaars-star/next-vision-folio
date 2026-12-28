import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks, STUDIO } from "@/data/site";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        document.getElementById("menu-button")?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/95">
      <nav aria-label="Main" className="container flex h-16 items-center justify-between md:h-20">
        <a href="#top" className="inline-block py-2 font-display text-2xl tracking-wide md:text-[1.7rem]">
          {STUDIO}
        </a>

        <ul className="hidden items-center gap-4 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="inline-block px-2 py-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a href="#contact" className="btn-dark ml-4 min-h-11 px-6">
              Book a shoot
            </a>
          </li>
        </ul>

        <button
          id="menu-button"
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="-mr-2 inline-flex h-11 w-11 items-center justify-center md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-border bg-background md:hidden">
          <ul className="container flex flex-col py-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 font-display text-2xl"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="mt-4">
              <a href="#contact" onClick={() => setOpen(false)} className="btn-dark w-full">
                Book a shoot
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
