import { useLang } from '../i18n.jsx'
import { profile, ui } from '../data/content.js'
import { Arrow, Download, GitHub, LinkedIn, Mail, Sparkle } from './icons.jsx'
import Marquee from './Marquee.jsx'

export default function Contact() {
  const { t } = useLang()
  return (
    <footer className="contact" id="contact">
      <div className="contact__inner">
        <Sparkle size={48} className="contact__spark" />
        <h2 className="contact__title">
          <span>{t(ui.contactBandTop)}</span>
          <span className="contact__outline">{t(ui.contactBandBottom)}</span>
        </h2>
        <p className="contact__text">{t(ui.contactText)}</p>

        <div className="contact__actions">
          <a className="btn btn--light" href={`mailto:${profile.email}`}>
            <Mail /> {t(ui.sayHello)} <Arrow />
          </a>
          <a className="btn btn--ghost" href={profile.cv} download>
            <Download /> {t(ui.downloadCv)}
          </a>
        </div>

        <ul className="contact__links">
          <li>
            <a href={profile.github} target="_blank" rel="noreferrer">
              <GitHub /> GitHub
            </a>
          </li>
          <li>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <LinkedIn /> LinkedIn
            </a>
          </li>
          <li>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </li>
          <li>
            <a href={profile.phoneHref}>{profile.phone}</a>
          </li>
        </ul>
      </div>

      <Marquee variant="marquee--footer" />
      <div className="contact__bottom">
        <span>© {profile.year} {profile.name}</span>
        <span>{t(ui.rights)}</span>
        <a href="#top">{t(ui.backToTop)} ↑</a>
      </div>
    </footer>
  )
}
