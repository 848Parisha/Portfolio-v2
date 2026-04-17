import fs from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';
import { cache } from 'react';

const contentDirectory = path.join(process.cwd(), 'content', 'case-studies');

export type CaseStudyMetric = {
  label: string;
  value: string;
};

export type CaseStudyFrontmatter = {
  slug: string;
  title: string;
  headline: string;
  category: string;
  year: string;
  role: string;
  stack: string[];
  result: string;
  summary: string;
  order: number;
  metrics: CaseStudyMetric[];
};

export type CaseStudy = CaseStudyFrontmatter & {
  content: string;
};

export type CaseStudyPreview = CaseStudyFrontmatter;

const readCaseStudyFile = cache(async (fileName: string): Promise<CaseStudy> => {
  const filePath = path.join(contentDirectory, fileName);
  const fileContents = await fs.readFile(filePath, 'utf8');
  const { data, content } = matter(fileContents);
  const frontmatter = data as CaseStudyFrontmatter;

  return {
    ...frontmatter,
    content
  };
});

export const getCaseStudyPreviews = cache(async (): Promise<CaseStudyPreview[]> => {
  const fileNames = await fs.readdir(contentDirectory);
  const studies = await Promise.all(
    fileNames
      .filter((fileName) => fileName.endsWith('.md'))
      .map(async (fileName) => readCaseStudyFile(fileName))
  );

  return studies.sort((first, second) => first.order - second.order);
});

export const getCaseStudySlugs = cache(async (): Promise<string[]> => {
  const previews = await getCaseStudyPreviews();
  return previews.map((study) => study.slug);
});

export const getCaseStudyBySlug = cache(async (slug: string): Promise<CaseStudy | null> => {
  const previews = await getCaseStudyPreviews();
  const preview = previews.find((entry) => entry.slug === slug);

  if (!preview) {
    return null;
  }

  const fileName = `${preview.slug}.md`;
  return readCaseStudyFile(fileName);
});