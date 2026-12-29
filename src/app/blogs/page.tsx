import type { Metadata } from 'next';
import Link from 'next/link';
import BlogIndex from './blog-index';
import s from './blogs.module.css';

export const metadata: Metadata = {
  title: 'Journal | SAMA studio',
  description: 'The SAMA studio journal on architecture, interiors, and practice.',
};

export default function BlogsPage() {
  return <main id="site-content" tabIndex={-1} className={s.index}>
    <header className={s.intro}>
      <nav aria-label="Breadcrumb" className={s.breadcrumb}>
        <ol>
          <li><Link href="/">Home</Link></li>
          <li aria-current="page"><span aria-hidden="true">/</span> Journal</li>
        </ol>
      </nav>
      <h1>journal.</h1>
    </header>
    <BlogIndex />
  </main>;
}
