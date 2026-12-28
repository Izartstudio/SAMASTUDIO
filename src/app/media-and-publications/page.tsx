import type { Metadata } from 'next';
import Link from 'next/link';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Media & Publications | SAMA studio',
};

export default function MediaAndPublications() {
  return <main className={styles.page}>
    <header><Link href="/">SAMA studio</Link></header>
    <section className={styles.content} aria-labelledby="media-title">
      <h1 id="media-title">Media &amp; Publications</h1>
      <p>For press inquiries, contact <a href="mailto:hello@sa-ma.in">hello@sa-ma.in</a>.</p>
    </section>
  </main>;
}
