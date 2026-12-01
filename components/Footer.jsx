import "./Footer.css";
import Image from "next/image";
import Link from "next/link";

const footerLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Collections", href: "/collections" },
  { name: "Bespoke", href: "/bespoke" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Journal", href: "/journal" },
  { name: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="thryve-footer">
      <div className="footer-container">

        {/* TOP FOOTER */}
        <div className="footer-top">

          {/* BRAND */}
          <div className="footer-brand">
            <Link href="/" className="footer-logo">
              <Image
                src="/images/logo.png"
                alt="THRYVE by Sukanya"
                width={180}
                height={100}
              />
            </Link>

            <p className="footer-brand-description">
              Art, furniture and décor crafted to bring
              character, warmth and meaning into the spaces
              we call home.
            </p>

            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-instagram"
            >
              Instagram
            </a>
          </div>

          {/* NAVIGATION */}
          <div className="footer-navigation">
            <h3>Explore</h3>

            <ul>
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href}>{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div className="footer-contact">
            <h3>Get in touch</h3>

            <p>
              Have an idea for your space?
              <br />
              We&apos;d love to create with you.
            </p>

            <a href="mailto:hello@thryve.com">
              hello@thryve.com
            </a>

            <a href="tel:+910000000000">
              +91 XXXXX XXXXX
            </a>
          </div>

          {/* LOCATION / NOTE */}
          <div className="footer-note">
            <h3>Our philosophy</h3>

            <p>
              Thoughtfully made.
              <br />
              Created with intention.
              <br />
              Designed to be lived in.
            </p>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="footer-divider"></div>

        {/* BOTTOM */}
        <div className="footer-bottom">
         <p>© 2026 THRYVE by Sukanya</p>

          <p className="footer-bottom-center">
            Made with intention.
          </p>

          <Link href="/" className="footer-back-top">
            Back to top
          </Link>
        </div>

      </div>
    </footer>
  );
}
