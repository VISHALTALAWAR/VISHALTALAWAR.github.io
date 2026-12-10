/**
 * Content for the Selected Work section.
 * PLACEHOLDER DATA: replace with real projects once decided.
 */

export interface Project {
  /** Unique, URL-safe id. Used as the React key and, later, to match a screenshot. */
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly tags: readonly string[];
  /** Where the card links to (repo or demo). '#work' keeps the click on this section for now. */
  readonly href: string;
  /** Alt text for the screenshot, once real images are added. */
  readonly imageAlt: string;
}

export const workIntro =
  'A few projects that reflect my approach to building robust and user-focused applications.';

export const allProjectsUrl = 'https://github.com/VISHALTALAWAR';

export const projects: readonly Project[] = [
  {
    id: 'project-one',
    title: 'Project One',
    description:
      'Placeholder description. One or two sentences about what this project does and who it is for.',
    tags: ['Tag one', 'Tag two', 'Tag three'],
    href: '#work',
    imageAlt: 'Screenshot of Project One',
  },
  {
    id: 'project-two',
    title: 'Project Two',
    description:
      'Placeholder description. One or two sentences about what this project does and who it is for.',
    tags: ['Tag one', 'Tag two', 'Tag three'],
    href: '#work',
    imageAlt: 'Screenshot of Project Two',
  },
];