import { useEffect, useState } from "react";
import logo from "../assets/medhalabs_logo.png";

const LINKS = [
  { label: "Products", href: "/#products" },
  { label: "Work", href: "/#projects" },
  { label: "Services", href: "/#services" },
  { label: "Our story", href: "/#journey" },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`site-header${scrolled || open ? " is-solid" : ""}`}>
      <div className="wrap site-header-inner">
        <a href="/" className="brand" onClick={close} aria-label="Medhā Labs, home">
          <img src={logo} alt="" width="42" height="38" />
          <span>
            <b>medhā</b>labs.
          </span>
        </a>
        <nav id="site-nav" className={`site-nav${open ? " is-open" : ""}`} aria-label="Main">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={close}>
              {link.label}
            </a>
          ))}
          <a href="#contact" className="button button-small" onClick={close}>
            Start a project
          </a>
        </nav>
        <button
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
    </header>
  );
};

export default Header;
