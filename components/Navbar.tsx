
"use client";

import "./Navbar.css";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Collections", href: "/collections" },
  { name: "Bespoke", href: "/bespoke" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Journal", href: "/journal" },
  { name: "Contact", href: "/contact" },
];  

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header className="navbar">
        {/* LOGO */}
        <Link href="/" className="navbar-logo">
          <Image
            src="/images/newlogobig.png"
            alt="THRYVE by Sukanya"
            width={150}
            height={60}
            priority
            className="navbar-logo-image"
          />
        </Link>

        {/* CENTER */}
        <div className="navbar-center">
          <span>Artfully made.</span>
          <span>Thoughtfully lived.</span>
        </div>

        {/* MENU BUTTON */}
        <button
          className={`navbar-menu-button ${
            menuOpen ? "menu-active" : ""
          }`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="thryve-menu"
        >
          <span className="menu-label">
            {menuOpen ? "CLOSE" : "MENU"}
          </span>

          <span className="hamburger">
            <span></span>
            <span></span>
          </span>
        </button>
      </header>

      {/* OVERLAY */}
      <div
        className={`menu-overlay ${menuOpen ? "menu-open" : ""}`}
        onClick={() => setMenuOpen(false)}
      >
        <aside
          id="thryve-menu"
          className="menu-panel"
          aria-hidden={!menuOpen}
          onClick={(e) => e.stopPropagation()}
        >
          {/* TOP */}
          <div className="menu-top">
            <span className="menu-brand">THRYVE</span>

            <button
              className="menu-close"
              onClick={() => setMenuOpen(false)}
            >
              Close <span>×</span>
            </button>
          </div>

          {/* LINKS + IMAGE */}
          <div className="menu-main">
            <nav className="menu-navigation">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`menu-link ${
                    pathname === link.href
                      ? "menu-link-active"
                      : ""
                  }`}
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={() => setMenuOpen(false)}
                >
                  <span className="menu-link-name">
                    {link.name}
                  </span>
                </Link>
              ))}
            </nav>

            {/* ARTWORK */}
            <div className="menu-artwork">
              <Image
                src="/images/menu-artwork.jpg"
                alt="THRYVE art and craft"
                width={500}
                height={700}
                className="menu-artwork-image"
              />

              <p className="menu-artwork-caption">
                Artfully created. Thoughtfully curated.
              </p>
            </div>
          </div>

          {/* FOOTER */}
          <div className="menu-bottom">
            <p className="menu-bottom-text">
              Creating art for the spaces we call home.
            </p>

            <div className="menu-bottom-right">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                INSTAGRAM
              </a>

              <a href="mailto:hello@thryve.com">
                GET IN TOUCH
              </a>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
