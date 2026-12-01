
import "./Collections.css";
import Link from "next/link";
import Image from "next/image";

const collections = [
  {
    title: "Artworks",
    image: "/images/collection-artworks.jpg",
    href: "/collections/artworks",
  },
  {
    title: "Furniture",
    image: "/images/collection-furniture.jpg",
    href: "/collections/furniture",
  },
  {
    title: "Lighting",
    image: "/images/collection-lighting.jpg",
    href: "/collections/lighting",
  },
  {
    title: "Décor",
    image: "/images/collection-decor.jpg",
    href: "/collections/decor",
  },
  {
    title: "Wall Murals",
    image: "/images/collection-murals.jpg",
    href: "/collections/wall-murals",
  },
];

export default function Collections() {
  return (
    <section className="thryve-collections">
      <div className="collections-container">

        {/* SECTION HEADER */}
        <div className="collections-header">
          <div className="collections-heading-block">
            <h2>
              Curated Creations
              <br />
              for Thoughtful Living
            </h2>
          </div>

          <p className="collections-intro">
            From statement art to bespoke furniture, each collection
            is designed to bring character, warmth and a sense of
            artistry into your space.
          </p>
        </div>

        {/* COLLECTION CARDS */}
        <div className="collections-grid">
          {collections.map((collection) => (
            <Link
              href={collection.href}
              className="collection-card"
              key={collection.title}
            >
              <div className="collection-card-image">
                <Image
                  src={collection.image}
                  alt={collection.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 20vw"
                  className="collection-image"
                />

                <div className="collection-card-overlay" />

                <div className="collection-card-content">
                  <div className="collection-card-bottom">
                    <div>
                      <h3>{collection.title}</h3>
                      <span className="collection-card-line" />
                    </div>

                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* VIEW ALL */}
        <div className="collections-footer">
          <Link href="/collections" className="collections-view-all">
            Explore All Collections
          </Link>
        </div>

        {/* LOTUS WATERMARK */}
        <div className="collections-watermark">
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
