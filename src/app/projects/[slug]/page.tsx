import { Suspense, use } from 'react';
import ProjectStory from '@/components/project-story/project-story';
import { notFound } from 'next/navigation';
import { getProjects } from '@/sanity/content';
import s from '../projects.module.css';

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.length ? projects.map(({ slug }) => ({ slug })) : [{ slug: 'work' }];
}

type ProjectPageProps = { params: Promise<{ slug: string }> };

export default function ProjectPage({ params }: ProjectPageProps) {
  return <main id="site-content" tabIndex={-1} data-project-page>
    <Suspense fallback={<p className={s.intro} role="status">Loading project…</p>}>
      <ProjectDetails params={params} />
    </Suspense>
  </main>;
}

async function ProjectDetails({ params }: ProjectPageProps) {
  const projects = await getProjects();
  return <ProjectContent params={params} projects={projects} />;
}

function ProjectContent({ params, projects }: ProjectPageProps & { projects: Awaited<ReturnType<typeof getProjects>> }) {
  const { slug } = use(params);
  const index = projects.findIndex(project => project.slug === slug);
  const project = projects[index];
  if (!project) notFound();

  const nextIndex = (index + 1) % projects.length;
  const next = projects.length > 1 ? { project: projects[nextIndex], index: nextIndex + 1 } : undefined;
  return <ProjectStory project={project} index={index + 1} total={projects.length} next={next} />;
}
