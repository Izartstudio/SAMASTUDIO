import { cacheLife } from 'next/cache';
import { apiVersion, dataset, projectId } from './env';
import starterProjects from './projects.json';
import starterStories from './project-story.json';
import type { ProjectStory } from './project-story';
import { defaultSettings, type SiteSettings } from './site-settings';

export interface Project extends ProjectStory {
  slug: string;
  homepageFeature?: string;
  title: string;
  image: string;
  alt: string;
  description?: string;
  hotspot?: { x: number; y: number };
}

async function query<T>(groq: string): Promise<T> {
  const url = new URL(`https://${projectId}.api.sanity.io/v${apiVersion}/data/query/${dataset}`);
  url.searchParams.set('query', groq);
  url.searchParams.set('perspective', 'published');
  const response = await fetch(url, {
    headers: process.env.SANITY_READ_TOKEN
      ? { Authorization: `Bearer ${process.env.SANITY_READ_TOKEN}` }
      : undefined,
  });
  if (!response.ok) throw new Error(`Sanity request failed (${response.status})`);
  return (await response.json() as { result: T }).result;
}

const projectStories: Record<string, ProjectStory> = starterStories as Record<string, ProjectStory>;

const storyImage = '{ "url": asset->url, "alt": coalesce(alt, ""), hotspot }';
const storyRoom = `{ title, label, description, "image": image${storyImage} }`;

export async function getProjects(): Promise<Project[]> {
  'use cache';
  cacheLife({ stale: 30, revalidate: 30, expire: 3600 });
  if (!projectId) {
    return starterProjects.map(project => ({
      ...project,
      ...projectStories[project.slug],
      image: `/projects/${project.slug}.webp`,
    }));
  }
  return query<Project[]>(`*[_type == "project" && hidden != true && defined(slug.current) && defined(cover.asset->url)]
    | order(coalesce(displayOrder, 100) asc, title asc, _id asc) {
      "slug": slug.current,
      "homepageFeature": coalesce(homepageFeature, select(_id match "project.*" => string::split(_id, ".")[1]), slug.current),
      title, "image": cover.asset->url, "alt": coalesce(cover.alt, title),
      "hotspot": cover.hotspot, description, category, location, year, introduction,
      "heroImage": select(defined(heroImage.asset->url) => heroImage${storyImage}),
      "transition": select(defined(transition.before.image.asset->url) && defined(transition.after.image.asset->url) => transition {
        "before": before${storyRoom}, "after": after${storyRoom}
      }),
      "sections": sections[defined(image.asset->url)] {
        _key, layout, title, label, description, "image": image${storyImage},
        "secondaryImage": select(defined(secondaryImage.asset->url) => secondaryImage${storyImage})
      }
    }`);
}

export async function getSiteSettings(): Promise<SiteSettings> {
  'use cache';
  cacheLife({ stale: 30, revalidate: 30, expire: 3600 });
  if (!projectId) return defaultSettings;
  const settings = await query<Partial<SiteSettings> | null>(`*[_id == "siteSettings"][0] {
    workHeading, email, phone, location, footerQuestion, footerInvitation, footerNote
  }`).catch(error => {
    console.error('Could not load Sanity site settings.', error);
    return null;
  });
  if (!settings) return defaultSettings;
  return Object.fromEntries(
    Object.entries(defaultSettings).map(([key, value]) => [key, settings[key as keyof SiteSettings]?.trim() || value]),
  ) as SiteSettings;
}
