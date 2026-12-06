import React, { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";

const PAGES = [
  { to: "/", label: "Home", end: true },
  { to: "/Experience", label: "Experience" },
  { to: "/Education", label: "Education" },
  { to: "/Research", label: "Research" },
  { to: "/Projects", label: "Projects" },
];

const BLOG_URL = "https://mashaan14.github.io/YouTube-channel";

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);
  const toggleRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY >= 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close the mobile menu after navigating.
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // While the mobile menu is open: Escape closes it, a click outside closes it.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onPointer = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      ref={headerRef}
      className={`site-navbar${scrolled ? " site-navbar-scrolled" : ""}${open ? " is-open" : ""}`}
    >
      <div className="site-navbar-inner">
        <NavLink to="/" end className="site-navbar-brand" onClick={close}>
          Mashaan Alshammari
        </NavLink>

        <nav id="site-navigation" className="site-navbar-menu" aria-label="Main navigation">
          <ul className="site-navbar-pill">
            {PAGES.map(({ to, label, end }) => (
              <li key={to}>
                <NavLink to={to} end={end} className="site-navbar-link" onClick={close}>
                  {label}
                </NavLink>
              </li>
            ))}
            <li>
              <a
                href={BLOG_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="site-navbar-link"
                onClick={close}
              >
                Blog
                <span className="site-navbar-external" aria-hidden="true">↗</span>
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className="site-navbar-toggle"
          aria-controls="site-navigation"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((current) => !current)}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}

export default Navbar;
