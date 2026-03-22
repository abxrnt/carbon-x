"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

type NavItem = {
  label: string;
  href: string;
};

type SiteHeaderProps = {
  navItems: NavItem[];
};

function Brand() {
  return (
    <Link href="/" className="brand-lockup" aria-label="Carbon-X home">
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 32 32" fill="none">
          <path
            d="M24.6 9.4c0 8.4-6.8 15.2-15.2 15.2-1.7 0-3.3-.3-4.8-.8 1.8-6.9 7.4-12.2 14.4-13.5-.8 2.1-2.3 4-4.2 5.3 3.7-.4 7-2.4 9.2-5.6.4-.2.6-.4.6-.6Z"
            className="brand-stroke"
          />
          <path
            d="M13.7 7.2c6.1 0 11 4.9 11 11 0 1.7-.4 3.4-1.1 4.8-2.8-2.8-4.4-6.6-4.4-10.7 0-1.2.1-2.3.4-3.4-2.2.1-4.3.8-6.1 2 .9-2 2.5-3.7 4.6-4.8-.8-.6-2.5-.9-4.4-.9Z"
            className="brand-fill"
          />
        </svg>
      </span>
      <span>Carbon-X</span>
    </Link>
  );
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="m6 6 12 12M18 6 6 18"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SiteHeader({ navItems }: SiteHeaderProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container">
        <div className="site-header-inner">
          <Brand />

          <nav className="desktop-nav" aria-label="Primary navigation">
            {navItems.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a href="#beta" className="button button-primary">
              Launch beta
            </a>
            <button
              type="button"
              className="menu-toggle"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {open ? (
            <motion.div
              id="mobile-menu"
              className="mobile-menu"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              <div className="mobile-menu-inner">
                <nav className="mobile-nav" aria-label="Mobile navigation">
                  {navItems.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
                <a
                  href="#beta"
                  className="button button-primary"
                  onClick={() => setOpen(false)}
                >
                  Launch beta
                </a>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
