
import "./Hero.css";

export default function Hero() {
  return (
    <section className="thryve-hero">
      {/* Background image */}
      <div className="thryve-hero-image" />

      {/* Tall editorial panel */}
      <div className="thryve-hero-panel">
        <div className="hero-panel-content">
          <h1>
            Art for
            <br />
            <em>Lived Spaces</em>
          </h1>

          <div className="hero-divider" />

          <div className="hero-description-row">
            <p>
              Bringing creativity, craftsmanship and thoughtful
              design into spaces that feel uniquely yours.
            </p>

            <a href="/collections" className="hero-explore-button">
              Explore More
            </a>
          </div>

          <div className="hero-divider bottom-divider" />

          {/* Featured artwork */}
          <div className="hero-featured-art">
            <div className="hero-featured-image">
              <div className="hero-featured-image-inner" />
            </div>

            
          </div>
        </div>
      </div>

      {/* Side caption */}
      <div className="hero-side-caption">
        Thoughtfully made · In-house
      </div>
    </section>
  );
}
