import { useRef } from 'react';
import { profile } from '../../data/profile';
import { gsap, useGSAP } from '../../lib/gsap';
import styles from './Hero.module.css';

function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const { firstName, lastName, monogram, role, stack, intro, location } = profile;
  const badgeText = `${role} • ${role} • `.toUpperCase();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          motionOk: '(prefers-reduced-motion: no-preference)',
          wide: '(min-width: 56.01rem)',
        },
        (context) => {
          const motionOk = context.conditions?.motionOk;
          const wide = context.conditions?.wide;

          // Reduced motion: no animation at all, everything is simply visible.
          if (!motionOk) return;

          /* ───── Entrance: one timeline, overlapping steps ───── */
          const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 1 } });

          // 1. VT rises out of a mask
          tl.fromTo(
            `.${styles.monogram} > span`,
            { yPercent: 35, clipPath: 'inset(100% -10% -20% -10%)' },
            {
              yPercent: 0,
              clipPath: 'inset(-20% -10% -20% -10%)',
              duration: 1.2,
              ease: 'expo.out',
              stagger: 0.15,
            },
            0,
          );

          // 2. Paper scraps drop in, slightly rotated, one after another
          tl.from(
            `.${styles.paper}`,
            {
              autoAlpha: 0,
              y: 60,
              rotation: (i: number) => (i % 2 === 0 ? -8 : 8),
              stagger: 0.08,
            },
            0.2,
          );

          // 3. Portrait revealed from the bottom up
          tl.fromTo(
            `.${styles.portrait}`,
            { clipPath: 'inset(100% 0% 0% 0%)' },
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'expo.out', clearProps: 'clipPath' },
            0.5,
          );

          // 4. Right column: each item slides up in turn
          tl.from(`.${styles.details} > *`, { autoAlpha: 0, y: 24, stagger: 0.08 }, 0.6);

          // 5. Handwritten name "written" left to right, line by line, then the underline
          tl.fromTo(
            [`.${styles.nameFirst}`, `.${styles.nameLast}`, `.${styles.nameUnderline}`],
            { clipPath: 'inset(-30% 100% -30% -10%)' },
            {
              clipPath: 'inset(-30% -10% -30% -10%)',
              duration: 0.8,
              ease: 'power2.inOut',
              stagger: 0.45,
            },
            1.0,
          );

          // 6. Badge pops in with a quarter turn
          tl.from(
            `.${styles.badge}`,
            {
              autoAlpha: 0,
              scale: 0.6,
              rotation: -60,
              transformOrigin: '50% 50%',
              ease: 'back.out(1.6)',
            },
            1.4,
          );

          // 7. Dry-brush strokes painted in, stroke by stroke
          tl.fromTo(
            `.${styles.scribble} path`,
            { strokeDasharray: 1, strokeDashoffset: 1 },
            { strokeDashoffset: 0, duration: 0.6, ease: 'power2.out', stagger: 0.06 },
            1.6,
          );

          // 8. Small details last
          tl.from(`.${styles.location}`, { autoAlpha: 0, y: 12 }, 1.8);
          tl.from(`.${styles.scrollLine}`, { scaleY: 0, transformOrigin: 'top center' }, 1.8);

          /* ───── Badge text turns slowly, forever ───── */
          gsap.to('[data-anim="badge-ring"]', {
            rotation: 360,
            svgOrigin: '60 60',
            duration: 30,
            ease: 'none',
            repeat: -1,
          });

          /* ───── Scroll parallax: wide screens only ───── */
          if (wide) {
            const scrub = {
              trigger: rootRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            };
            gsap.to(`.${styles.monogram}`, { yPercent: -12, ease: 'none', scrollTrigger: scrub });
            gsap.to(`.${styles.collage}`, { yPercent: -6, ease: 'none', scrollTrigger: { ...scrub } });
            gsap.to(`.${styles.name}`, { yPercent: -30, ease: 'none', scrollTrigger: { ...scrub } });
          }
        },
      );

      return () => mm.revert();
    },
    { scope: rootRef },
  );
  return (
    <section ref={rootRef} id="top" className={styles.hero} aria-labelledby="hero-title">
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

        {/* Dry-brush sweep: pathLength="1" lets GSAP draw each stroke from 0 to 1 */}
        <svg className={styles.scribble} viewBox="0 0 300 110" aria-hidden="true">
          <path d="M4 104 C 70 70, 160 36, 296 14" pathLength="1" strokeWidth="2.6" />
          <path d="M10 108 C 80 76, 170 44, 288 22" pathLength="1" strokeWidth="1.6" />
          <path d="M0 98 C 64 66, 150 32, 270 8" pathLength="1" strokeWidth="1.2" opacity="0.7" />
          <path d="M18 106 C 90 80, 180 52, 280 32" pathLength="1" strokeWidth="2" />
          <path d="M30 109 C 100 86, 190 60, 262 42" pathLength="1" strokeWidth="1.1" opacity="0.6" />
          <path d="M8 101 C 76 72, 164 40, 300 18" pathLength="1" strokeWidth="0.9" opacity="0.8" />
          <path d="M40 104 C 110 80, 180 56, 230 44" pathLength="1" strokeWidth="1.8" opacity="0.5" />
        </svg>

        {/* Circular badge: only the ring of text rotates, the arrow stays still */}
        <svg className={styles.badge} viewBox="0 0 120 120" aria-hidden="true">
          <defs>
            <path
              id="hero-badge-circle"
              d="M 60,60 m -42,0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
            />
          </defs>
          <circle className={styles.badgeDisc} cx="60" cy="60" r="58" />
          <g data-anim="badge-ring">
            <text className={styles.badgeText}>
              <textPath href="#hero-badge-circle" textLength="263">
                {badgeText}
              </textPath>
            </text>
          </g>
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