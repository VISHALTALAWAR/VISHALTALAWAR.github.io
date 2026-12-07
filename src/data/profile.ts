export interface Profile {
  readonly firstName: string;
  readonly lastName: string;
  readonly monogram: string;
  readonly role: string;
  readonly stack: readonly (readonly [string, string])[];
  readonly intro: string;
  readonly location: string;
}

export const profile: Profile = {
  firstName: 'Vishal',
  lastName: 'Talawar',
  monogram: 'VT',
  role: 'Software Engineer',
  stack: [
    ['.NET', 'React'],
    ['SQL', 'Angular'],
  ],
  intro: 'I build reliable and user-focused software that solves real problems.',
  location: 'Based in India',
};