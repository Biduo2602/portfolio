import { useLang } from '../i18n.jsx'
import { projects, ui } from '../data/content.js'
import { Arrow, GitHub } from './icons.jsx'
import ProjectVisual from './ProjectVisual.jsx'

export default function Projects() {
  const { t } = useLang()
  return (
    <section className="section projects">
      {projects.map((p, i) => (
        <article className="project reveal" key={p.id}>
          <div className="project__meta">
            <p className="kicker">
              {t(ui.projectsKicker)} — {t(p.category)}
            </p>
            <p className="project__num">{String(i + 1).padStart(2, '0')}</p>
            <h3 className="h-display project__title">{p.title}</h3>
            <p className="project__summary">{t(p.summary)}</p>
            <ul className="project__points">
              {p.points.map((pt, j) => (
                <li key={j}>{t(pt)}</li>
              ))}
            </ul>

            <dl className="project__facts">
              <div>
                <dt>{t(ui.role)}</dt>
                <dd>{t(p.role)}</dd>
              </div>
              <div>
                <dt>{t(ui.type)}</dt>
                <dd>{t(p.type)}</dd>
              </div>
            </dl>

            <ul className="pills">
              {p.stack.map((s) => (
                <li className="pill" key={s}>{s}</li>
              ))}
            </ul>

            {p.repo ? (
              <a className="btn" href={p.repo} target="_blank" rel="noreferrer">
                <GitHub /> {t(ui.viewCode)} <Arrow />
              </a>
            ) : (
              <p className="project__private">{t(ui.privateRepo)}</p>
            )}
          </div>

          <div className="project__visual">
            <ProjectVisual id={p.id} />
          </div>
        </article>
      ))}
    </section>
  )
}
