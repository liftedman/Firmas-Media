"use client";

import { useEffect, useId, useRef, useState } from "react";

const navItems = [
  { href: "#services", label: "Services" },
  { href: "#platform", label: "Platform" },
  { href: "#scenarios", label: "Scenarios" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const menuId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleResize() {
      if (window.innerWidth > 720) {
        setIsOpen(false);
      }
    }

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    buttonRef.current?.setAttribute("aria-expanded", isOpen ? "true" : "false");
    menuRef.current?.setAttribute("aria-hidden", isOpen ? "false" : "true");
  }, [isOpen]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <header className="site-header">
      <div className="container header-row">
        <a href="#top" className="logo-mark">
          FIRMAS<span>.</span>NG
        </a>

        <nav className="desktop-nav" aria-label="Primary">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a href="#contact" className="button primary header-button">
            Start a Project
          </a>
          <button
            ref={buttonRef}
            type="button"
            className="menu-button"
            aria-expanded="false"
            aria-controls={menuId}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setIsOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <div
        ref={menuRef}
        id={menuId}
        className={`mobile-menu${isOpen ? " open" : ""}`}
        aria-hidden="true"
      >
        <nav className="mobile-nav" aria-label="Mobile">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setIsOpen(false)}>
              {item.label}
            </a>
          ))}
          <a href="#contact" className="button primary mobile-cta" onClick={() => setIsOpen(false)}>
            Start a Project
          </a>
        </nav>
      </div>
    </header>
  );
}
