export const about = {
  lead:
    'A software engineer with 3+ years of experience building reliable, secure applications across .NET backends and Angular front ends.',
  body:
    "I've spent most of my career on a product-based fintech platform: designing versioned REST APIs with role-based access, optimising SQL Server queries and automating Azure release pipelines. Today I'm building a test-results viewer that lets automation teams follow their test runs and see what passed and failed, with an Angular front end on a C#, .NET and SQL backend.",
} as const;

export type TechIconName = 'csharp' | 'dotnet' | 'sql' | 'javascript' | 'angular' | 'react';

export interface Tech {
  readonly name: string;
  readonly icon: TechIconName;
}

export const techStack: readonly Tech[] = [
  { name: 'C#', icon: 'csharp' },
  { name: '.NET', icon: 'dotnet' },
  { name: 'SQL', icon: 'sql' },
  { name: 'JavaScript', icon: 'javascript' },
  { name: 'Angular', icon: 'angular' },
  { name: 'React', icon: 'react' },
];