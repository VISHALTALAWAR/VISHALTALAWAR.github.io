import { gsap } from './gsap';

/**
 * Shared scroll behaviour for every section below the hero:
 *  - Entrance animations play when a section scrolls into view, and replay
 *    only after the user scrolls back above it and comes down again.
 *  - As a section scrolls away, it dims, shrinks slightly and drifts up,
 *    so the section currently on screen feels "in focus".
 */

/** ScrollTrigger settings for a section's entrance timeline. */
export function revealTrigger(trigger: string | Element, start: string): ScrollTrigger.Vars {
  // onEnter: play · onLeave: nothing · onEnterBack: nothing · onLeaveBack: reverse (reset)
  return { trigger, start, toggleActions: 'play none none reverse' };
}

/** Dims, shrinks and lifts a section as it scrolls out of view, tied to the scrollbar. */
export function addFocusExit(section: Element | null): void {
  if (!section) return;

  gsap.to(section, {
    opacity: 0.35,
    scale: 0.97,
    y: -40,
    ease: 'none',
    transformOrigin: '50% 100%',
    scrollTrigger: { trigger: section, start: 'bottom 60%', end: 'bottom top', scrub: true },
  });
}