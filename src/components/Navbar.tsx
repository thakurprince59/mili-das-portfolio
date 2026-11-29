import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "About", id: "about" },
  { label: "Education", id: "education" },
  { label: "Experience", id: "experience" },
  { label: "Interests", id: "interests" },
  { label: "Contact", id: "contact" },
];

interface NavbarProps {
  activeSection: string;
  onNavigate: (id: string) => void;
}

export default function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sectionIds = links.map((link) => link.id);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) onNavigate(visible.target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.15, 0.4] },
    );

    sectionIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, [onNavigate]);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <a
          className="wordmark"
          href="#home"
          aria-label="Mili Das — home"
          onClick={() => {
            onNavigate("home");
            closeMenu();
          }}
        >
          <span className="wordmark-initial">M</span>
          <span className="wordmark-text">
            Mili Das<span>Geography &amp; education</span>
          </span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="primary-links"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        <div
          className={`nav-links${menuOpen ? " nav-links-open" : ""}`}
          id="primary-links"
        >
          {links.map(({ label, id }) => (
            <a
              className={activeSection === id ? "nav-link nav-link-active" : "nav-link"}
              href={`#${id}`}
              aria-current={activeSection === id ? "location" : undefined}
              key={id}
              onClick={() => {
                onNavigate(id);
                closeMenu();
              }}
            >
              {label}
            </a>
          ))}
          <a className="nav-cta" href="#achievements" onClick={closeMenu}>
            View achievements <span aria-hidden="true">↗</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
