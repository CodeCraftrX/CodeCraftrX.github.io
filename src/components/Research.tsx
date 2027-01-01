import { research } from '../data/research'

export function Research() {
  return (
    <section id="research">
      <h2>Applied research at Georgia State</h2>
      <div className="two">
        {research.map((item) => (
          <div key={item.title}>
            <h3>{item.title}</h3>
            <p>
              {item.summary}{' '}
              {item.codeUrl && (
                <a href={item.codeUrl} target="_blank" rel="noopener">
                  View the code
                </a>
              )}
            </p>
            <p className="stack">
              <b>Technologies</b> {item.stack.join(', ')}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
