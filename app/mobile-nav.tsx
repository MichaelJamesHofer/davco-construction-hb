"use client";

import { useEffect, useRef, useState } from "react";

const navigation = [
  { href: "#services", label: "Services", number: "01" },
  { href: "#approach", label: "Approach", number: "02" },
  { href: "#contact", label: "Contact", number: "03" },
];

export default function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    document.body.classList.add("mobile-menu-open");

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;

      setIsOpen(false);
      requestAnimationFrame(() => toggleRef.current?.focus());
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.classList.remove("mobile-menu-open");
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 961px)");
    const closeAtDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setIsOpen(false);
    };

    desktopQuery.addEventListener("change", closeAtDesktop);
    return () => desktopQuery.removeEventListener("change", closeAtDesktop);
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <div className={`mobile-nav${isOpen ? " is-open" : ""}`}>
      <button
        ref={toggleRef}
        className="menu-toggle"
        type="button"
        aria-expanded={isOpen}
        aria-controls="mobile-primary-nav"
        onClick={() => setIsOpen((open) => !open)}
      >
        <span>{isOpen ? "Close" : "Menu"}</span>
        <span className="menu-icon" aria-hidden="true">
          <span />
          <span />
        </span>
      </button>

      <div id="mobile-primary-nav" className="mobile-menu" hidden={!isOpen}>
        <button
          className="mobile-menu-backdrop"
          type="button"
          aria-label="Close navigation menu"
          onClick={closeMenu}
        />
        <nav className="mobile-menu-panel" aria-label="Mobile navigation">
          <p>Navigate</p>
          <div className="mobile-menu-links">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} onClick={closeMenu} data-scroll-link>
                <span>{item.number}</span>
                <strong>{item.label}</strong>
                <span aria-hidden="true">↘</span>
              </a>
            ))}
          </div>
          <a className="mobile-menu-call" href="tel:+17147574296" onClick={closeMenu}>
            <span>Call (714) 757-4296</span>
            <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </div>
    </div>
  );
}
