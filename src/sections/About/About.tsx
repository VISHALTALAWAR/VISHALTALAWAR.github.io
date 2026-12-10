import { useRef } from 'react';
import { about, techStack } from '../../data/about';
import { gsap, useGSAP } from '../../lib/gsap';
import { addFocusExit, revealTrigger } from '../../lib/sectionMotion';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import TechIcon from '../../components/TechIcon/TechIcon';
import styles from './About.module.css';

function About() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Only animate when the user hasn't asked for reduced motion.
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        /* ───── Intro: heading, divider, text, collage ───── */
        const intro = gsap.timeline({
          defaults: { ease: 'power3.out', duration: 0.9 },
          scrollTrigger: revealTrigger(`.${styles.intro}`, 'top 75%'),
        });

        // Heading lines rise out of a mask, one after the other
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

        // Divider draws downwards
        intro.from(`.${styles.divider}`, { scaleY: 0, transformOrigin: 'top center' }, 0.2);

        // Lead sentence, then body paragraph
        intro.from(`.${styles.text} > *`, { autoAlpha: 0, y: 24, stagger: 0.12 }, 0.3);

        // Circle outline grows in behind the collage
        intro.from(
          `.${styles.ring}`,
          { autoAlpha: 0, scale: 0.6, duration: 1.2, transformOrigin: '50% 50%' },
          0.4,
        );

        // Papers and photo drop in with a slight tilt
        intro.from(
          [`.${styles.paperLight}`, `.${styles.paperOrange}`, `.${styles.photo}`],
          {
            autoAlpha: 0,
            y: 40,
            rotation: (i: number) => (i % 2 === 0 ? -6 : 6),
            stagger: 0.1,
          },
          0.45,
        );

        /* ───── Technology strip: its own trigger, it sits lower ───── */
        const tech = gsap.timeline({
          defaults: { ease: 'power3.out', duration: 0.7 },
          scrollTrigger: revealTrigger(`.${styles.tech}`, 'top 85%'),
        });

        // Top and bottom rules "draw" left to right
        tech.fromTo(
          `.${styles.tech}`,
          { clipPath: 'inset(0% 100% 0% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'power2.inOut', clearProps: 'clipPath' },
          0,
        );

        tech.from(`.${styles.techLabel}`, { autoAlpha: 0, x: -16 }, 0.4);
        tech.from(`.${styles.techItem}`, { autoAlpha: 0, y: 16, stagger: 0.08 }, 0.5);

        /* ───── Option A / C: dim as the section scrolls away ───── */
        addFocusExit(rootRef.current);
      });

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <section ref={rootRef} id="about" className={styles.about} aria-labelledby="about-title">
      <div className={styles.intro}>
        <div className={styles.heading}>
          <SectionHeading id="about-title" lines={['About', 'Me']} />
        </div>

        <span className={styles.divider} aria-hidden="true" />

        <div className={styles.text}>
          <p className={styles.lead}>{about.lead}</p>
          <p className={styles.body}>{about.body}</p>
        </div>

        {/* Small photo collage (placeholder until about-photo.jpg is added) */}
        <div className={styles.collage} aria-hidden="true">
          <span className={styles.ring} />
          <span className={`${styles.paper} ${styles.paperLight}`} />
          <span className={`${styles.paper} ${styles.paperOrange}`} />
          <div className={styles.photo} />
        </div>
      </div>

      {/* Technology strip */}
      <div className={styles.tech}>
        <h3 className={styles.techLabel}>What I work with</h3>
        <ul className={styles.techList}>
          {techStack.map(({ name, icon }) => (
            <li key={name} className={styles.techItem}>
              <TechIcon name={icon} className={styles.techIcon} />
              <span>{name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default About;