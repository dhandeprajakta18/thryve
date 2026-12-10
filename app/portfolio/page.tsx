
"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import "./PortfolioPage.css";

const projects = [
  {
    id: 1,
    title: "Botanical Expressions",
    category: "Art & Paintings",
    image: "/images/collection-artworks.jpg",
    number: "01",
  },
  {
    id: 2,
    title: "Artful Living",
    category: "Furniture & Décor",
    image: "/images/collection-furniture.jpg",
    number: "02",
  },
  {
    id: 3,
    title: "Light & Form",
    category: "Lighting",
    image: "/images/collection-lighting.jpg",
    number: "03",
  },
  {
    id: 4,
    title: "Walls of Imagination",
    category: "Wall Murals",
    image: "/images/collection-murals.jpg",
    number: "04",
  },
  {
    id: 5,
    title: "Thoughtful Details",
    category: "Furniture & Décor",
    image: "/images/collection-decor.jpg",
    number: "05",
  },
  {
    id: 6,
    title: "Made with Intention",
    category: "Art & Paintings",
    image: "/images/about-artwork.jpg",
    number: "06",
  },
  {
    id: 7,
    title: "The Art of Making",
    category: "Bespoke",
    image: "/images/bespoke-detail.jpg",
    number: "07",
  },
  {
    id: 8,
    title: "Creative Spaces",
    category: "Bespoke",
    image: "/images/studio-lotus.jpg",
    number: "08",
  },
];

const categories = [
  "All",
  "Art & Paintings",
  "Furniture & Décor",
  "Lighting",
  "Wall Murals",
  "Bespoke",
];

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  return (
    <main className="portfolio-page">
      <Navbar />

      {/* HERO */}
      <section className="portfolio-hero">
        <div className="portfolio-hero-content">
          <span className="portfolio-eyebrow">
            A COLLECTION OF CREATIVE EXPRESSIONS
          </span>

          <h1>
            Ideas brought
            <br />
            <em>to life.</em>
          </h1>

          <p>
            A glimpse into our creative world. Explore the art,
            objects and spaces shaped by imagination and thoughtful
            craftsmanship.
          </p>
        </div>

        <div className="portfolio-hero-bottom">
          <span>THE THRYVE PORTFOLIO</span>
          <span>ART · DESIGN · CRAFT</span>
        </div>
      </section>

      {/* INTRO */}
      <section className="portfolio-intro">
        <Image
          src="/images/lotus-mark.png"
          alt="THRYVE lotus emblem"
          width={48}
          height={48}
        />

        <h2>
          Every piece tells
          <br />
          <em>its own story.</em>
        </h2>

        <p>
          From individual artworks to thoughtfully designed
          interiors, each creation reflects a love for detail,
          experimentation and artistic expression.
        </p>
      </section>

      {/* GALLERY */}
      <section className="portfolio-gallery">
        <div className="portfolio-gallery-heading">
          <div>
            <span className="portfolio-eyebrow">
              SELECTED WORKS
            </span>

            <h2>
              The creative <em>collection.</em>
            </h2>
          </div>

          <p>
            A selection of creations from the world of THRYVE.
          </p>
        </div>

        {/* FILTERS */}
        <div className="portfolio-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={
                activeCategory === category
                  ? "portfolio-filter active"
                  : "portfolio-filter"
              }
              onClick={() => setActiveCategory(category)}
              type="button"
            >
              {category}
            </button>
          ))}
        </div>

        {/* PROJECT GRID */}
        <div className="portfolio-grid">
          {filteredProjects.map((project) => (
            <article
              className="portfolio-card"
              key={project.id}
            >
              <div className="portfolio-card-image">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                />

                <span className="portfolio-card-number">
                  {project.number}
                </span>
              </div>

              <div className="portfolio-card-info">
                <div>
                  <span className="portfolio-card-category">
                    {project.category}
                  </span>

                  <h3>{project.title}</h3>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <p className="portfolio-empty">
            More creations coming soon.
          </p>
        )}
      </section>

      {/* CLOSING */}
      <section className="portfolio-closing">
        <span className="portfolio-eyebrow">
          HAVE A CREATIVE IDEA?
        </span>

        <h2>
          Let's make something
          <br />
          <em>meaningful.</em>
        </h2>

        <p>
          Have a vision of your own? We'd love to explore it with you.
        </p>

        <a
          href="/bespoke"
          className="portfolio-closing-link"
        >
          EXPLORE BESPOKE CREATIONS
        </a>
      </section>

      <Footer />
    </main>
  );
}
