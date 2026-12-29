import { Suspense } from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { articleSections, excerpt, posts } from '../posts';
import ArticleTimeline from './ArticleTimeline';

import s from '../blogs.module.css';

type ArticlePage = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ArticlePage): Promise<Metadata> {
  const { slug } = await params;

  const post = posts.find(item => item.slug === slug);

  if (!post) return {};

  return {
    title: `${post.title} | SAMA studio`,
    description: excerpt,
  };
}

export default function BlogArticle({
  params,
}: ArticlePage) {
  return (
    <main
      id="site-content"
      tabIndex={-1}
      className={s.editorialArticle}
    >
      <Suspense fallback={null}>
        <ArticleContent params={params} />
      </Suspense>
    </main>
  );
}

async function ArticleContent({ params }: ArticlePage) {
  const { slug } = await params;

  const post = posts.find(item => item.slug === slug);

  if (!post) notFound();

  const nextPost =
    posts[(posts.indexOf(post) + 1) % posts.length];

  const sections = articleSections.map((section, index) => ({
    ...section,
    id: `section-${index + 1}`,
  }));

  const timelineSections = sections.map(section => ({
    id: section.id,
    title: section.title || 'Introduction',
  }));

  const wordCount = articleSections
    .flatMap(section => [
      section.title,
      ...section.paragraphs,
    ])
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  const readingTime = Math.max(
    1,
    Math.ceil(wordCount / 200)
  );

  return (
    <>
      <div className={s.articleShell}>

        {/* STICKY LEFT SIDEBAR */}

        <ArticleTimeline
          category={post.category}
          title={post.title}
          sections={timelineSections}
        />

        {/* MAIN ARTICLE */}

        <article
          className={s.articleMain}
          id="article-reading-area"
        >

          {/* ARTICLE HEADER */}

          <header className={s.editorialHeading}>
            <div className={s.editorialMeta}>
              <span>{post.category}</span>

              <span aria-hidden="true">—</span>

              <span>{readingTime} min read</span>
            </div>

            <h1>{post.title}</h1>

            <p className={s.editorialLead}>
              {excerpt}
            </p>
          </header>

          {/* FEATURED IMAGE */}

          <figure className={s.articleHeroFigure}>
            <div className={s.editorialImage}>
              <Image
                src={post.image}
                alt={post.alt}
                fill
                sizes="(max-width: 600px) 100vw, 72vw"
                preload
              />
            </div>

            <figcaption className={s.editorialCaption}>
              <span>Fig. 01</span>
              <p>{post.alt}</p>
            </figcaption>
          </figure>

          {/* ARTICLE BODY */}

          <div className={s.articleReadingColumn}>
            {sections.map(section => (
              <section
                key={section.id}
                id={section.id}
                className={s.editorialSection}
              >
                {section.title && (
                  <h2>{section.title}</h2>
                )}

                {section.paragraphs.map(
                  (paragraph, index) => (
                    <p key={index}>
                      {paragraph}
                    </p>
                  )
                )}
              </section>
            ))}
          </div>

        </article>

      </div>

      {/* AUTHOR SECTION */}

      <footer
        className={`${s.editorialGrid} ${s.editorialAuthorRow}`}
      >
        <div className={s.editorialRail}>
          <span>(−) Author</span>
        </div>

        <div className={s.editorialAuthor}>
          <div className={s.editorialAuthorInfo}>
            <h3>SAMA Studio</h3>

            <p>
              Exploring architecture, interiors,
              materiality and the relationship
              between people and spaces.
            </p>

            <Link href="/about">
              About the studio ↗
            </Link>
          </div>
        </div>
      </footer>

      {/* NEXT ARTICLE */}

      <nav
        className={s.editorialGrid}
        aria-label="Article navigation"
      >
        <Link
          href={`/blogs/${nextPost.slug}`}
          className={s.editorialNext}
        >
          <span>
            Next <span aria-hidden="true">→</span>
          </span>

          <strong>{nextPost.title}</strong>
        </Link>
      </nav>
    </>
  );
}