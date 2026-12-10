import { useRef } from 'react';
import { allProjectsUrl, projects, workIntro } from '../../data/projects';
import { gsap, useGSAP } from '../../lib/gsap';
import { addFocusExit, revealTrigger } from '../../lib/sectionMotion';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import styles from './Work.module.css';

/** External links open in a new tab; in-page links (#work) stay in this tab. */
function linkProps(href: string): { target?: string; rel?: string } {
  return href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {};
}

function Work() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        /* ───── Intro: heading, divider, lead, link ───── */
        const intro = gsap.timeline({
          defaults: { ease: 'power3.out', duration: 0.9 },
          scrollTrigger: revealTrigger(`.${styles.intro}`, 'top 75%'),
        });

        intro.fromTo(
          'h2 > span',
          { yPercent: 35, clipPath: 'inset(100% -10% -20% -10%)' },
          {
            yPercent: 0,
            clipPath: 'inset(-20% -10% -20% -10%)',
            duration: 1.1,
            ease: 'expo.out',
            stagger: 0.12,
          },
          0,
        );

        intro.from(`.${styles.divider}`, { scaleY: 0, transformOrigin: 'top center' }, 0.2);
        intro.from(`.${styles.lead}`, { autoAlpha: 0, y: 24 }, 0.3);

        // opacity (not autoAlpha) keeps the link reachable with the keyboard while hidden
        intro.from(`.${styles.allLink}`, { opacity: 0, y: 12 }, 0.5);

        /* ───── Cards: rise in one after the other, then their screenshots ───── */
        const cards = gsap.timeline({
          defaults: { ease: 'power3.out', duration: 1 },
          scrollTrigger: revealTrigger(`.${styles.cards}`, 'top 80%'),
        });

        // opacity, not autoAlpha: the cards contain links that must stay focusable
        cards.from(`.${styles.card}`, { opacity: 0, y: 80, stagger: 0.15 }, 0);

        // Torn paper settles from a stronger tilt
        cards.from(`.${styles.mediaPaper}`, { rotation: 8, opacity: 0, stagger: 0.15 }, 0.3);

        // Screenshot wipes in from top to bottom
        cards.fromTo(
          `.${styles.shot}`,
          { clipPath: 'inset(0% 0% 100% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.1,
            ease: 'expo.out',
            stagger: 0.15,
            clearProps: 'clipPath',
          },
          0.4,
        );

        // Tape is "stuck on" last
        cards.from(
          `.${styles.tape}`,
          { opacity: 0, scale: 1.4, duration: 0.5, ease: 'back.out(2)', stagger: 0.15 },
          0.9,
        );

        /* ───── Option A / C: dim as the section scrolls away ───── */
        addFocusExit(rootRef.current);
      });

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <section ref={rootRef} id="work" className={styles.work} aria-labelledby="work-title">
      {/* Heading | divider | intro | "View all projects" — same grid as About */}
      <div className={styles.intro}>
        <div className={styles.heading}>
          <SectionHeading id="work-title" lines={['Selected', 'Work']} />
        </div>

        <span className={styles.divider} aria-hidden="true" />

        <p className={styles.lead}>{workIntro}</p>

        <a href={allProjectsUrl} className={styles.allLink} {...linkProps(allProjectsUrl)}>
          View all projects <span aria-hidden="true">↗</span>
        </a>
      </div>

      {/* Project cards: the whole card is clickable through the title link */}
      <ul className={styles.cards}>
        {projects.map((project, index) => (
          <li key={project.id}>
            <article className={styles.card}>
              <div className={styles.content}>
                <p className={styles.index}>({String(index + 1).padStart(2, '0')})</p>

                <h3 className={styles.title}>
                  <a href={project.href} className={styles.cardLink} {...linkProps(project.href)}>
                    {project.title}
                  </a>
                </h3>

                <p className={styles.description}>{project.description}</p>

                <ul className={styles.tags} aria-label="Technologies">
                  {project.tags.map((tag) => (
                    <li key={tag} className={styles.tag}>
                      {tag}
                    </li>
                  ))}
                </ul>

                <span className={styles.arrow} aria-hidden="true">
                  <span className={styles.arrowGlyph}>↗</span>
                </span>
              </div>

              {/* Screenshot on torn paper with tape (placeholder until real images are added) */}
              <div className={styles.media} aria-hidden="true">
                <span className={styles.mediaPaper} />
                <div className={styles.shot}>
                  <div className={styles.shotImage} />
                </div>
                <span className={styles.tape} />
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Work;