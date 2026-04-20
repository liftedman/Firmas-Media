"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";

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
  const [mounted, setMounted] = useState(false);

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
    setMounted(true);
    return () => setMounted(false);
  }, []);

  useEffect(() => {
    // keep DOM attributes in sync for accessibility
    if (buttonRef.current) buttonRef.current.setAttribute("aria-expanded", isOpen ? "true" : "false");
    if (menuRef.current) menuRef.current.setAttribute("aria-hidden", isOpen ? "false" : "true");
  }, [isOpen]);

  useEffect(() => {
    // Fallback: apply inline styles to ensure the menu becomes visible when toggled
    const el = menuRef.current;
    if (!el) return;
    if (isOpen) {
      el.style.display = "block";
      el.style.visibility = "visible";
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
      el.style.pointerEvents = "auto";
    } else {
      el.style.display = "";
      el.style.visibility = "hidden";
      el.style.opacity = "0";
      el.style.transform = "translateY(-6px)";
      el.style.pointerEvents = "none";
    }
  }, [isOpen]);

  // Do not lock body scroll when mobile menu opens — allow page to scroll behind the overlay
  // (Removed body overflow lock to keep background scrollable per design requirement.)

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
            aria-controls={menuId}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => {
              console.log('menu-toggle', isOpen ? 'closing' : 'opening');
              setIsOpen((open) => !open);
            }}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* Mobile menu is rendered via a portal into document.body so it isn't affected by header stacking contexts */}
      {mounted &&
        createPortal(
          <div
            ref={menuRef}
            id={menuId}
            className={`mobile-menu${isOpen ? " open" : ""}`}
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
          </div>,
          document.body
        )}
    </header>
  );
}
