
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import "./CollectionsPage.css";

const collections = [
  {
    title: "Art & Paintings",
    description:
      "Original artworks and expressive paintings that bring personality, emotion and a sense of individuality into your space.",
    image: "/images/collection-artworks.jpg",
    link: "/portfolio",
    style: "art",
  },
  {
    title: "Furniture & Décor",
    description:
      "Thoughtfully designed furniture and distinctive objects that bring beauty, character and purpose into everyday living.",
    image: "/images/collection-furniture.jpg",
    link: "/portfolio",
    style: "furniture",
  },
  {
    title: "Lighting",
    description:
      "Sculptural lighting creations that play with form, texture and warmth to create an atmosphere of their own.",
    image: "/images/collection-lighting.jpg",
    link: "/portfolio",
    style: "lighting",
  },
  {
    title: "Walls & Murals",
    description:
      "From intricate murals to expressive wall compositions, transform your walls into a canvas for imagination.",
    image: "/images/collection-murals.jpg",
    link: "/portfolio",
    style: "murals",
  },
  {
    title: "Artful Décor",
    description:
      "Thoughtful finishing touches and artistic accents that make a space feel personal, collected and beautifully lived in.",
    image: "/images/collection-decor.jpg",
    link: "/portfolio",
    style: "decor",
  },
];

export default function CollectionsPage() {
  return (
    <main className="collections-page">
      <Navbar />

      {/* HERO */}
      <section className="collections-hero">
        <div className="collections-hero-watermark" />

        <div className="collections-hero-copy">
          <h1>
            A world of art.
            <br />
            <em>In every form.</em>
          </h1>

          <p>
            Thoughtful creations, artistic expressions and
            beautiful objects. Discover the many ways we
            bring imagination into the spaces we live in.
          </p>

          <a href="#collection-explore" className="collections-scroll-link">
            Explore the world of THRYVE
            <span className="scroll-line" />
          </a>
        </div>

        <div className="collections-hero-image">
          <Image
            src="/images/hero-interior.jpg"
            alt="Artfully curated interior by THRYVE"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 48vw"
          />
          <div className="hero-image-caption">
            Artfully made. Thoughtfully lived.
          </div>
        </div>

        <div className="collections-hero-decoration">
          <Image
            src="/images/lotus-symbol.png"
            alt=""
            width={130}
            height={130}
          />
        </div>
      </section>

      {/* INTRO */}
      <section className="collections-intro">
        <div className="collections-intro-pattern" />

        <div className="collections-intro-content">
          <Image
            src="/images/lotus-mark.png"
            alt=""
            width={54}
            height={54}
          />

          <h2>
            Made to be seen.
            <br />
            <em>Created to be lived.</em>
          </h2>

          <p>
            Every piece begins with an idea. Every detail
            carries an intention. Together, they create
            something that feels entirely your own.
          </p>
        </div>
      </section>

      {/* COLLECTIONS */}
      <section
        className="collections-list"
        id="collection-explore"
      >
        <div className="collections-list-title">
          <h2>
            Explore our
            <br />
            <em>creative world.</em>
          </h2>
          <p>
            Art, objects and spaces — each thoughtfully
            imagined, beautifully made and designed to
            leave a lasting impression.
          </p>
        </div>

        <div className="collections-items">
          {collections.map((item, index) => (
            <article
              className={`collection-feature collection-${item.style}`}
              key={item.title}
            >
              <Link
                href={item.link}
                className="collection-feature-image"
                aria-label={`Explore ${item.title}`}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 55vw"
                />
              </Link>

              <div className="collection-feature-content">
                <span className="collection-flower">
                  <Image
                    src="/images/lotus-mark.png"
                    alt=""
                    width={30}
                    height={30}
                  />
                </span>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <Link
                  href={item.link}
                  className="collection-feature-link"
                >
                  Discover collection
                  <span className="collection-link-line" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* BESPOKE */}
      <section className="collections-bespoke">
        <div className="collections-bespoke-watermark" />

        <div className="collections-bespoke-content">
          <Image
            src="/images/lotus-symbol.png"
            alt=""
            width={65}
            height={65}
          />

          <h2>
            Something uniquely
            <br />
            <em>yours.</em>
          </h2>

          <p>
            Have an idea that goes beyond a collection?
            Let’s create something personal, shaped around
            your imagination and your space.
          </p>

          <Link
            href="/bespoke"
            className="collections-bespoke-link"
          >
            Explore bespoke creations
            <span />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
