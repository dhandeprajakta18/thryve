
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import "./JournalPage.css";

const articles = [
  {
    category: "Art & Inspiration",
    title: "The beauty of bringing art into everyday spaces",
    description:
      "Discover how thoughtful artwork can add warmth, personality and a little more meaning to the spaces we live in.",
    image: "/images/collection-artworks.jpg",
  },
  {
    category: "Interiors & Living",
    title: "Creating spaces that tell your story",
    description:
      "A look at the little details, colours and objects that make a space feel personal and uniquely yours.",
    image: "/images/collection-furniture.jpg",
  },
  {
    category: "Craft & Process",
    title: "The art of making something by hand",
    description:
      "Explore the beauty of textures, materials and the thoughtful process behind creating something special.",
    image: "/images/about-craft.jpg",
  },
  {
    category: "Design & Details",
    title: "A different perspective on everyday objects",
    description:
      "How everyday objects can become expressions of creativity through thoughtful design and artistic detail.",
    image: "/images/collection-decor.jpg",
  },
];

export default function JournalPage() {
  const featuredArticle = articles[0];
  const remainingArticles = articles.slice(1);

  return (
    <main className="journal-page">
      <Navbar />

      {/* HERO */}
      <section className="journal-hero">
        <div className="journal-hero-watermark">
          <Image
            src="/images/lotus-symbol.png"
            alt=""
            fill
          />
        </div>

        <div className="journal-hero-content">
          <h1>
            A place for
            <br />
            <em>thoughts & stories.</em>
          </h1>

          <p>
            A collection of ideas, inspirations and creative
            discoveries from the world of art, design and
            thoughtful living.
          </p>
        </div>

        <div className="journal-hero-image">
          <Image
            src="/images/studio-lotus.jpg"
            alt="An artistic studio filled with creative inspiration"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 48vw"
          />
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="journal-intro">
        <div className="journal-intro-mark">
          <Image
            src="/images/lotus-mark.png"
            alt=""
            width={48}
            height={48}
          />
        </div>

        <h2>
          Little things that
          <br />
          <em>inspire bigger ideas.</em>
        </h2>

        <p>
          From the art we admire to the spaces we create,
          there is always something worth noticing.
          This is where we share the things that inspire us.
        </p>
      </section>

      {/* FEATURED STORY */}
      <section className="journal-featured">
        <Link
          href="/contact"
          className="journal-featured-image"
          aria-label="Enquire about the featured story"
        >
          <Image
            src={featuredArticle.image}
            alt={featuredArticle.title}
            fill
            sizes="(max-width: 768px) 100vw, 58vw"
          />
        </Link>

        <div className="journal-featured-content">
          <span className="journal-category">
            {featuredArticle.category}
          </span>

          <h2>{featuredArticle.title}</h2>

          <p>{featuredArticle.description}</p>

          <span className="journal-featured-note">
            A story from the THRYVE creative world.
          </span>
        </div>
      </section>

      {/* JOURNAL STORIES */}
      <section className="journal-stories">
        <div className="journal-stories-heading">
          <h2>
            Ideas worth
            <br />
            <em>spending time with.</em>
          </h2>

          <p>
            Notes on creativity, craftsmanship, interiors
            and the beauty of everyday things.
          </p>
        </div>

        <div className="journal-grid">
          {remainingArticles.map((article) => (
            <article
              className="journal-card"
              key={article.title}
            >
              <div className="journal-card-image">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 45vw"
                />
              </div>

              <div className="journal-card-content">
                <span className="journal-category">
                  {article.category}
                </span>

                <h3>{article.title}</h3>

                <p>{article.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CLOSING */}
      <section className="journal-closing">
        <div className="journal-closing-watermark">
          <Image
            src="/images/lotus-mark.png"
            alt=""
            fill
          />
        </div>

        <div className="journal-closing-content">
          <h2>
            Let inspiration
            <br />
            find its way <em>home.</em>
          </h2>

          <p>
            Explore the THRYVE collections and discover
            artistic creations made to bring more character
            and meaning into your space.
          </p>

          <Link
            href="/collections"
            className="journal-closing-link"
          >
            Explore our collections
            <span />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
