import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { articleSections, excerpt, posts } from '../posts';
import s from '../blogs.module.css';

type ArticlePage = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ArticlePage): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find(item => item.slug === slug);
  if (!post) return {};
  return { title: `${post.title} | SAMA studio`, description: excerpt };
}

export default async function BlogArticle({ params }: ArticlePage) {
  const { slug } = await params;
  const post = posts.find(item => item.slug === slug);
  if (!post) notFound();
  const nextPost = posts[(posts.indexOf(post) + 1) % posts.length];

  return <main id="site-content" tabIndex={-1} className={s.article}>
    <article>
      <header className={s.articleHeader}>
        <Link href="/blogs" className={s.back}>Back to journal</Link>
        <p className={s.category}>{post.category}</p>
        <h1>{post.title}</h1>
        <p className={s.lead}>{excerpt}</p>
      </header>
      <div className={s.articleImage}><Image src={post.image} alt={post.alt} fill sizes="(max-width: 600px) 100vw, 88vw" preload /></div>
      <div className={s.body}>
        {articleSections.map(section => <section key={section.title}>
          <h2>{section.title}</h2>
          {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        </section>)}
      </div>
    </article>
    <Link href={`/blogs/${nextPost.slug}`} className={s.next}>
      <span>Next article</span><strong>{nextPost.title}</strong><span className="sama-arrow" aria-hidden="true" />
    </Link>
  </main>;
}
