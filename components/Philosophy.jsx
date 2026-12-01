import "./Philosophy.css";

export default function Philosophy() {
  const principles = [
    {
      title: "Craft-Led",
      description:
        "Rooted in traditional techniques and artisan skill.",
      icon: (
        <svg viewBox="0 0 60 60" fill="none">
          <path d="M30 48C30 29 30 18 30 10" />
          <path d="M30 36C18 36 9 27 9 17C21 17 30 26 30 36Z" />
          <path d="M30 36C42 36 51 27 51 17C39 17 30 26 30 36Z" />
          <path d="M30 48C20 48 15 40 15 32" />
          <path d="M30 48C40 48 45 40 45 32" />
        </svg>
      ),
    },
    {
      title: "Thoughtful Design",
      description:
        "Created with purpose, for spaces that feel personal.",
      icon: (
        <svg viewBox="0 0 60 60" fill="none">
          <path d="M48 12C23 12 12 25 12 44C12 47 13 49 13 49C33 46 47 31 48 12Z" />
          <path d="M16 44L38 23" />
          <path d="M28 31L27 21" />
          <path d="M34 25L43 26" />
        </svg>
      ),
    },
    {
      title: "Made In-House",
      description:
        "From concept to creation, all under one roof.",
      icon: (
        <svg viewBox="0 0 60 60" fill="none">
          <path d="M8 30C16 16 24 16 30 30C36 44 44 44 52 30" />
          <path d="M8 30C16 44 24 44 30 30C36 16 44 16 52 30" />
        </svg>
      ),
    },
    {
      title: "For Lasting Spaces",
      description:
        "Pieces that bring warmth, character and a sense of belonging.",
      icon: (
        <svg viewBox="0 0 60 60" fill="none">
          <path d="M10 27L30 10L50 27" />
          <path d="M15 25V48H45V25" />
          <path d="M25 48V34H35V48" />
        </svg>
      ),
    },
  ];

  return (
    <section className="thryve-philosophy">
      <div className="philosophy-container">

        {/* HEADER */}
        <div className="philosophy-header">

          <div className="philosophy-lotus">
            <span></span>
            <svg viewBox="0 0 70 45" fill="none">
              <path d="M35 40C35 25 35 13 35 5" />
              <path d="M35 40C17 40 8 29 8 20C20 20 30 28 35 40Z" />
              <path d="M35 40C53 40 62 29 62 20C50 20 40 28 35 40Z" />
              <path d="M35 40C24 28 25 15 35 5C45 15 46 28 35 40Z" />
            </svg>
            <span></span>
          </div>

          <h2>Our Design Philosophy</h2>

          <p>
            We believe in timeless creations — where traditional
            craft meets thoughtful design, to shape spaces with
            meaning and character.
          </p>
        </div>

        {/* PRINCIPLES */}
        <div className="philosophy-grid">
          {principles.map((item) => (
            <div className="philosophy-item" key={item.title}>
              <div className="philosophy-icon">
                {item.icon}
              </div>

              <h3>{item.title}</h3>

              <p>{item.description}</p>
            </div>
          ))}
        </div>

        {/* WATERMARK */}
        <div className="philosophy-watermark">
          <svg viewBox="0 0 300 200" fill="none">
            <path d="M150 190C150 130 150 70 150 20" />
            <path d="M150 190C85 190 40 140 40 80C100 80 135 130 150 190Z" />
            <path d="M150 190C215 190 260 140 260 80C200 80 165 130 150 190Z" />
            <path d="M150 190C95 130 95 60 150 20C205 60 205 130 150 190Z" />
            <path d="M150 190C125 140 125 80 150 45C175 80 175 140 150 190Z" />
          </svg>
        </div>

      </div>
    </section>
  );
}
