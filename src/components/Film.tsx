export function Film() {
  return (
    <section id="film">
      <div>
        <h2>Project film</h2>
        <p className="sub">
          A two-minute animated film about the failures these systems were designed to prevent.
        </p>
      </div>
      <video
        controls
        playsInline
        preload="none"
        poster="media/film-poster.jpg"
        aria-label="Two-minute animated film about Abheesht’s projects"
      >
        <source src="media/abheesht-yanamala.mp4" type="video/mp4" />
      </video>
    </section>
  )
}
