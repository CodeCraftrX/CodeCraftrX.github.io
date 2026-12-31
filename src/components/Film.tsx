export function Film() {
  return (
    <section id="film">
      <div>
        <h2>Engineering, in two minutes</h2>
        <p className="sub">
          When software works, nothing happens. A two-minute film about security gaps, slow systems
          and failed payments, and how I engineer against them.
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
