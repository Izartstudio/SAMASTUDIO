import type { Metadata } from 'next';
import BlogIndex from './blog-index';
import s from './blogs.module.css';

export const metadata: Metadata = {
  title: 'Journal | SAMA studio',
  description: 'The SAMA studio journal on architecture, interiors, and practice.',
};

export default function BlogsPage() {
  return <main id="site-content" tabIndex={-1} className={s.index}>
    <div className={s.intro}><h1>journal.</h1></div>
    <BlogIndex />
  </main>;
}
