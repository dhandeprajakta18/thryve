
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import "./About.css";

export default function AboutPage() {
  return (
    <main className="about-page">
      <Navbar />

      {/* HERO */}
      <section className="about-hero">
        <div className="about-hero-content">
          <h1>
            A world shaped
            <br />
            by <em>art,</em> made for living.
          </h1>

          <p>
            We create thoughtful pieces that bring art, craftsmanship
            and individuality into everyday spaces.
          </p>
        </div>

        <div className="about-hero-bottom">
          <span>THRYVE BY SUKANYA</span>
          <span>ART • CRAFT • LIVING</span>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="about-story">
        <div className="about-story-content">
          <h2>
            More than objects.
            <br />
            <em>Expressions of art.</em>
          </h2>

          <p>
            THRYVE is a creative space where imagination takes form.
            From paintings and furniture to wallpapers and murals,
            every creation begins with an idea and is brought to life
            with thoughtful detail.
          </p>

          <p>
            Rooted in artistic expression and made with intention,
            our work is designed to make spaces feel personal,
            meaningful and uniquely yours.
          </p>
        </div>

        <div className="about-story-image">
          <Image
            src="/images/about-studio.jpg"
            alt="THRYVE creative studio"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="about-philosophy">
        <div className="about-philosophy-content">
          <div className="about-lotus">
            <Image
              src="/images/lotus-mark.png"
              alt="THRYVE lotus emblem"
              width={72}
              height={72}
            />
          </div>

          <h2>
            Art should feel
            <br />
            <em>like it belongs.</em>
          </h2>

          <p>
            We believe the most beautiful spaces are the ones that
            tell a story. A little colour, a thoughtful detail,
            a piece made just for you — it all comes together to
            create something truly personal.
          </p>
        </div>
      </section>

      {/* CREATIVE WORLD */}
      <section className="about-create">
        <div className="about-create-heading">
          <h2>
            A little bit of art.
            <br />
            <em>A lot of imagination.</em>
          </h2>

          <p>
            Our creative world moves across forms, materials and
            spaces. Each offering is an opportunity to bring
            something distinctive into your world.
          </p>
        </div>

        <div className="about-create-grid">
          <div className="about-create-card">
            <span className="about-create-number">01</span>
            <h3>Art & Paintings</h3>
            <p>
              Original artworks and expressive pieces that bring
              personality and character to your walls.
            </p>
          </div>

          <div className="about-create-card">
            <span className="about-create-number">02</span>
            <h3>Furniture & Décor</h3>
            <p>
              Thoughtfully designed furniture, lamps and décor
              that make everyday living feel special.
            </p>
          </div>

          <div className="about-create-card">
            <span className="about-create-number">03</span>
            <h3>Walls & Murals</h3>
            <p>
              Artistic wallpapers and hand-created murals that
              transform ordinary spaces into experiences.
            </p>
          </div>

          <div className="about-create-card">
            <span className="about-create-number">04</span>
            <h3>Bespoke Creations</h3>
            <p>
              Personalised creations shaped around your ideas,
              preferences and the spaces you call your own.
            </p>
          </div>
        </div>
      </section>

      {/* THE MAKING */}
      <section className="about-making">
        <div className="about-making-image">
          <Image
            src="/images/about-craft.jpg"
            alt="Art and craftsmanship at THRYVE"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        <div className="about-making-content">
          <h2>
            Made with
            <br />
            <em>thought and feeling.</em>
          </h2>

          <p>
            Every THRYVE creation is developed in-house, allowing
            ideas to move from concept to creation with care.
          </p>

          <p>
            We enjoy exploring materials, experimenting with
            textures and finding beauty in the details. It is
            this process that makes every piece feel considered
            and full of character.
          </p>
        </div>
      </section>

      {/* CLOSING */}
      <section className="about-closing">
        <h2>
          Let art find
          <br />
          its way into <em>your world.</em>
        </h2>

        <p>
          Discover creations made to bring a little more meaning
          and imagination into your everyday.
        </p>

        <Link href="/collections" className="about-closing-link">
          EXPLORE OUR COLLECTIONS
        </Link>
      </section>

      <Footer />
    </main>
  );
}
