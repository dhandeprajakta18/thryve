
import "./AboutSection.css";
import Image from "next/image";
import Link from "next/link";

export default function AboutSection() {
  return (
    <section className="thryve-about">
      <div className="thryve-about-container">

        {/* TEXT — LEFT */}
        <div className="thryve-about-content">
          <h2>
            A studio for art, objects
            <br className="about-desktop-break" />
            and spaces with soul.
          </h2>

          <p className="thryve-about-description">
            THRYVE creates original artworks, bespoke furniture,
            décor and interior pieces, blending traditional craft
            with a contemporary sensibility. Every creation is
            thoughtfully designed and handcrafted in-house.
          </p>

          <Link href="/about" className="thryve-about-link">
            About THRYVE
          </Link>
        </div>

        {/* ARTWORK — RIGHT */}
        <div className="thryve-about-art">
          <Image
            src="/images/about-artwork.jpg"
            alt="Textured handcrafted artwork by THRYVE"
            width={700}
            height={900}
            className="thryve-about-image"
          />
        </div>

        {/* LOTUS WATERMARK — LEFT */}
        <div className="thryve-about-watermark">
          <Image
            src="/images/lotus-symbol.png"
            alt=""
            width={500}
            height={500}
            aria-hidden="true"
          />
        </div>

      </div>
    </section>
  );
}
