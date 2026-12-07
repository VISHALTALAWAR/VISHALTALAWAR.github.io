import { profile } from '../../data/profile';
import styles from './Hero.module.css';

function Hero() {
  const { firstName, lastName, monogram, role, stack, intro, location } = profile;
  const badgeText = `${role} • ${role} • `.toUpperCase();

  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-title">
      {/* Oversized monogram: decorative, the real name is the h1 */}
      <div className={styles.monogram} aria-hidden="true">
        <span className={styles.monogramFirst}>{monogram.charAt(0)}</span>
        <span className={styles.monogramSecond}>{monogram.charAt(1)}</span>
      </div>

      {/* "Based in India" → "Based" / "in India" on two lines */}
      <p className={styles.location}>{location.replace(' ', '\n')}</p>

      {/* Portrait collage: layers are listed bottom → top */}
      <div className={styles.collage}>
        <span className={`${styles.paper} ${styles.paperPeach}`} aria-hidden="true" />
        <span className={`${styles.paper} ${styles.paperBack}`} aria-hidden="true" />
        <span className={`${styles.paper} ${styles.paperLight}`} aria-hidden="true" />
        <span className={`${styles.paper} ${styles.paperSpeckle}`} aria-hidden="true" />
        <span className={`${styles.paper} ${styles.paperTorn}`} aria-hidden="true" />
        <span className={`${styles.paper} ${styles.paperStrip}`} aria-hidden="true" />

        {/* Temporary placeholder, replaced by <img> once portrait.jpg is added */}
        <div
          className={styles.portrait}
          role="img"
          aria-label={`Portrait of ${firstName} ${lastName}`}
        />

        {/* Orange scrap sits ON TOP of the photo's top edge */}
        <span className={`${styles.paper} ${styles.paperNews}`} aria-hidden="true" />

        {/* Dry-brush sweep: starts below-left of the photo and crosses its corner */}
        <svg className={styles.scribble} viewBox="0 0 300 110" aria-hidden="true">
          <path d="M4 104 C 70 70, 160 36, 296 14" strokeWidth="2.6" />
          <path d="M10 108 C 80 76, 170 44, 288 22" strokeWidth="1.6" />
          <path d="M0 98 C 64 66, 150 32, 270 8" strokeWidth="1.2" opacity="0.7" />
          <path d="M18 106 C 90 80, 180 52, 280 32" strokeWidth="2" />
          <path d="M30 109 C 100 86, 190 60, 262 42" strokeWidth="1.1" opacity="0.6" />
          <path d="M8 101 C 76 72, 164 40, 300 18" strokeWidth="0.9" opacity="0.8" />
          <path d="M40 104 C 110 80, 180 56, 230 44" strokeWidth="1.8" opacity="0.5" />
        </svg>

        {/* Circular badge */}
        <svg className={styles.badge} viewBox="0 0 120 120" aria-hidden="true">
          <defs>
            <path
              id="hero-badge-circle"
              d="M 60,60 m -42,0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
            />
          </defs>
          <circle className={styles.badgeDisc} cx="60" cy="60" r="58" />
          <text className={styles.badgeText}>
            <textPath href="#hero-badge-circle" textLength="263">
              {badgeText}
            </textPath>
          </text>
          <path className={styles.badgeArrow} d="M48 72 L72 48 M56 48 H72 V64" />
        </svg>
      </div>

      {/* Handwritten name: the page's main heading */}
      <h1 id="hero-title" className={styles.name}>
        <span className={styles.nameFirst}>{firstName}</span>{' '}
        <span className={styles.nameLast}>
          {lastName}
          <span aria-hidden="true">.</span>
        </span>
        <svg className={styles.nameUnderline} viewBox="0 0 240 32" aria-hidden="true">
          <path d="M4 22 C 60 10, 150 6, 236 12 C 242 12.5, 244 16, 238 17 C 160 14, 80 20, 8 28 C 2 29, 0 24, 4 22 Z" />
        </svg>
      </h1>

      {/* Right column */}
      <div className={styles.details}>
        <p className={styles.index}>(01)</p>
        <span className={styles.rule} aria-hidden="true" />
        <p className={styles.role}>{role}</p>

        <ul className={styles.stack}>
          {stack.map(([left, right]) => (
            <li key={left}>
              {left} <span aria-hidden="true">/</span> {right}
            </li>
          ))}
        </ul>

        <p className={styles.intro}>{intro}</p>

        <div className={styles.actions}>
          <a href="#work" className={styles.primaryAction}>
            Selected work <span aria-hidden="true">↘</span>
          </a>
          <a href="#contact" className={styles.secondaryAction}>
            Get in touch <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <span className={styles.scrollLine} aria-hidden="true" />
    </section>
  );
}

export default Hero;