
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import "./BespokePage.css";

const bespokeServices = [
  {
    title: "Artwork made around you",
    description:
      "Original paintings and artistic expressions shaped by your inspiration, favourite colours and personal story.",
    image: "/images/collection-artworks.jpg",
    className: "bespoke-artwork",
  },
  {
    title: "Objects with character",
    description:
      "Distinctive furniture, lighting and decorative pieces imagined to complement your surroundings.",
    image: "/images/collection-furniture.jpg",
    className: "bespoke-objects",
  },
  {
    title: "Walls with a story",
    description:
      "Personalised murals and wallpapers that turn your walls into an expression of your imagination.",
    image: "/images/collection-murals.jpg",
    className: "bespoke-walls",
  },
  {
    title: "Something entirely yours",
    description:
      "One-of-a-kind creations developed from your ideas, your space and the things that inspire you.",
    image: "/images/bespoke-detail.jpg",
    className: "bespoke-personal",
  },
];

const process = [
  {
    title: "It begins with an idea.",
    description:
      "Share your thoughts, references, inspirations or even a feeling you would love to translate into something tangible.",
  },
  {
    title: "We shape the vision.",
    description:
      "Together, we explore the design direction, materials, colours and finer details that will bring your idea together.",
  },
  {
    title: "Made with intention.",
    description:
      "Your creation comes to life through thoughtful design, artistic exploration and careful craftsmanship.",
  },
];

export default function BespokePage() {
  return (
    <main className="bespoke-page">
      <Navbar />

      {/* HERO */}
      <section className="bespoke-hero">
        <div className="bespoke-hero-background">
          <Image
            src="/images/lotus-symbol.png"
            alt=""
            width={360}
            height={360}
          />
        </div>

        <div className="bespoke-hero-content">
          <h1>
            Not just created.
            <br />
            <em>Created for you.</em>
          </h1>

          <p>
            Your space, your imagination, your story.
            Let's turn the ideas you have been dreaming
            about into something beautiful and personal.
          </p>

          <Link href="/contact" className="bespoke-hero-link">
            Let's create something together
            <span />
          </Link>
        </div>

        <div className="bespoke-hero-visual">
          <div className="bespoke-hero-image-main">
            <Image
              src="/images/bespoke-main.jpg"
              alt="A bespoke artistic creation"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 55vw"
            />
          </div>

          <div className="bespoke-hero-image-small">
            <Image
              src="/images/bespoke-detail.jpg"
              alt="Artisan details and materials"
              fill
              sizes="180px"
            />
          </div>

          <div className="bespoke-hero-caption">
            <Image
              src="/images/lotus-mark.png"
              alt=""
              width={34}
              height={34}
            />
            <span>Thoughtfully imagined. Beautifully made.</span>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="bespoke-intro">
        <div className="bespoke-intro-image">
          <Image
            src="/images/about-studio.jpg"
            alt="Creative studio and artistic inspiration"
            fill
            sizes="(max-width: 768px) 100vw, 40vw"
          />
        </div>

        <div className="bespoke-intro-content">
          <Image
            src="/images/lotus-mark.png"
            alt=""
            width={46}
            height={46}
          />

          <h2>
            The most meaningful
            <br />
            creations are the ones
            <br />
            <em>that feel like you.</em>
          </h2>

          <p>
            At THRYVE, we believe art should feel personal.
            Bespoke creations give you the freedom to explore
            something beyond the ordinary — a piece that
            reflects your taste, your imagination and the
            way you want to experience your space.
          </p>

          <p>
            Whether you arrive with a detailed concept or
            just a little inspiration, we would love to
            explore the possibilities with you.
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bespoke-services">
        <div className="bespoke-services-heading">
          <h2>
            Imagine it.
            <br />
            <em>We can create it.</em>
          </h2>

          <p>
            From expressive artwork to thoughtfully designed
            objects, your ideas can take shape in many forms.
            Here are just a few ways we can create together.
          </p>
        </div>

        <div className="bespoke-services-grid">
          {bespokeServices.map((service) => (
            <article
              className={`bespoke-service ${service.className}`}
              key={service.title}
            >
              <div className="bespoke-service-image">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              <div className="bespoke-service-content">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CRAFTSMANSHIP */}
      <section className="bespoke-craft">
        <div className="bespoke-craft-image">
          <Image
            src="/images/about-craft.jpg"
            alt="Handcrafted artistic work"
            fill
            sizes="100vw"
          />
        </div>

        <div className="bespoke-craft-overlay">
          <Image
            src="/images/lotus-symbol.png"
            alt=""
            width={65}
            height={65}
          />

          <h2>
            Beauty lives in
            <br />
            the <em>little details.</em>
          </h2>

          <p>
            The choice of a colour. The feel of a texture.
            The smallest finishing touch. We believe these
            details are what make a creation truly special.
          </p>
        </div>
      </section>

      {/* PROCESS */}
      <section className="bespoke-process">
        <div className="bespoke-process-heading">
          <h2>
            From a little
            <br />
            inspiration to
            <br />
            <em>something extraordinary.</em>
          </h2>

          <p>
            Every bespoke creation is a collaboration.
            We keep the journey thoughtful, open and
            shaped around the idea we are bringing to life.
          </p>
        </div>

        <div className="bespoke-process-list">
          {process.map((step, index) => (
            <article className="bespoke-process-item" key={step.title}>
              <span className="bespoke-process-index">
                {String(index + 1).padStart(2, "0")}
              </span>

              <h3>{step.title}</h3>

              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bespoke-closing">
        <div className="bespoke-closing-watermark" />

        <div className="bespoke-closing-content">
          <Image
            src="/images/lotus-mark.png"
            alt=""
            width={55}
            height={55}
          />

          <h2>
            Let's make
            <br />
            something <em>meaningful.</em>
          </h2>

          <p>
            Have an idea, a space or a vision in mind?
            We'd love to hear about it. Tell us what
            inspires you and let's begin.
          </p>

          <Link href="/contact" className="bespoke-closing-link">
            Start a conversation
            <span />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
