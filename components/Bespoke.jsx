
import "./Bespoke.css";
import Link from "next/link";

export default function Bespoke() {
  return (
    <section className="bespoke-section">
      <div className="bespoke-inner">

        {/* LEFT - ARTWORK */}
        <div className="bespoke-visual">
          <div className="bespoke-main-image">
            <div className="bespoke-main-image-inner" />
          </div>

          <div className="bespoke-detail-image">
            <div className="bespoke-detail-image-inner" />
          </div>
        </div>

        {/* RIGHT - CONTENT */}
        <div className="bespoke-content">

          <h2>
            Made for
            <br />
            <em>Your Space</em>
          </h2>

          <p className="bespoke-description">
            Collaborative, considered and crafted in-house,
            our bespoke pieces are tailored to your space,
            style and story.
          </p>

          {/* PROCESS */}
          <div className="bespoke-process">

            <div className="bespoke-process-item">
              <div className="bespoke-process-icon">
                <svg
                  viewBox="0 0 48 48"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M24 39C24 39 8 30 8 18C8 11 16 6 24 15C32 6 40 11 40 18C40 30 24 39 24 39Z" />
                  <path d="M24 39V15" />
                  <path d="M16 19L24 28L32 19" />
                  <path d="M12 26L24 35L36 26" />
                </svg>
              </div>
              <span>Concept</span>
            </div>

            <div className="bespoke-process-item">
              <div className="bespoke-process-icon">
                <svg
                  viewBox="0 0 48 48"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M6 29L19 17C22 14 26 15 27 18L31 14C34 11 38 13 38 16L41 13C44 10 47 14 44 17L31 30C28 33 23 34 19 32L13 36" />
                  <path d="M7 38L14 31" />
                </svg>
              </div>
              <span>Craft</span>
            </div>

            <div className="bespoke-process-item">
              <div className="bespoke-process-icon">
                <svg
                  viewBox="0 0 48 48"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M6 22L24 7L42 22" />
                  <path d="M11 20V40H37V20" />
                  <path d="M20 40V28H28V40" />
                </svg>
              </div>
              <span>Create</span>
            </div>

          </div>

          {/* CTA */}
          <Link href="/bespoke" className="bespoke-button">
            Discuss a Bespoke Project
          </Link>

        </div>
      </div>
    </section>
  );
}
