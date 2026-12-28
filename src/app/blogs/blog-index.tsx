'use client';

import { moveWithinControls } from '@/lib/keyboard-navigation';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { categories, excerpt, posts } from './posts';
import s from './blogs.module.css';

export default function BlogIndex() {
  const [category, setCategory] = useState<(typeof categories)[number]>('All');
  const visible = category === 'All' ? posts : posts.filter(post => post.category === category);

  return <>
    <div className={s.filters} role="group" aria-label="Filter articles by category" onKeyDown={moveWithinControls}>
      {categories.map(item => <button key={item} type="button" aria-pressed={item === category} onClick={() => setCategory(item)}>{item}</button>)}
    </div>
    <p className="visually-hidden" role="status">{visible.length} {visible.length === 1 ? 'article' : 'articles'}</p>
    <ul className={s.cards} aria-label="Journal articles">
      {visible.map(post => <li key={post.slug}>
        <article>
          <Link href={`/blogs/${post.slug}`} className={s.card}>
            <div className={s.cardImage}><Image src={post.image} alt={post.alt} fill sizes="(max-width: 600px) 90vw, (max-width: 1024px) 45vw, 30vw" /></div>
            <h2>{post.title}</h2>
            <p>{excerpt}</p>
            <div className={s.cardMeta}><span>{post.category}</span><span className="sama-arrow" aria-hidden="true" /></div>
          </Link>
        </article>
      </li>)}
    </ul>
  </>;
}
