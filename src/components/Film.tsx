export function Film() {
  return (
    <section id="film">
      <div>
        <h2>Prefer to watch?</h2>
        <p className="sub">
          A two-minute animated film I made about these projects: what could have gone wrong in each
          system, and the engineering that prevented it.
        </p>
      </div>
      <video
        controls
        playsInline
        preload="none"
        poster="media/film-poster.jpg"
        aria-label="Two-minute animated film about Abheesht’s projects"
      >
        <source src="media/nothing-happened.mp4" type="video/mp4" />
      </video>
    </section>
  )
}
