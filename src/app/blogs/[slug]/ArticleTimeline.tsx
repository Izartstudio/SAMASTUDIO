'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import s from '../blogs.module.css';

type TimelineSection = {
  id: string;
  title: string;
};

type Props = {
  category: string;
  title: string;
  sections: TimelineSection[];
};

export default function ArticleTimeline({
  category,
  title,
  sections,
}: Props) {
  const [activeIndex, setActiveIndex] = useState(-1);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      const activationPoint = window.innerHeight * 0.3;

      let current = -1;

      sections.forEach((section, index) => {
        const element = document.getElementById(section.id);

        if (
          element &&
          element.getBoundingClientRect().top <= activationPoint
        ) {
          current = index;
        }
      });

      setActiveIndex(current);
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();

    window.addEventListener('scroll', onScroll, {
      passive: true,
    });

    window.addEventListener('resize', onScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [sections]);

  return (
    <aside className={s.articleTimeline}>

      {/* BREADCRUMB */}

      <div className={s.timelineHeader}>
        <nav
          className={s.timelineBreadcrumb}
          aria-label="Breadcrumb"
        >
          <Link href="/">Home</Link>

          <span aria-hidden="true">/</span>

          <Link href="/blogs">Journal</Link>

          <span aria-hidden="true">/</span>

          <span
            className={s.timelineBreadcrumbCurrent}
            aria-current="page"
          >
            {title}
          </span>
        </nav>

        <span className={s.timelineCategory}>
          {category}
        </span>
      </div>

      {/* ARTICLE CONTENTS */}

      <nav
        className={s.timelineNavigation}
        aria-label="Article contents"
      >
        <p className={s.timelineLabel}>
          (−) In this article
        </p>

        <ol className={s.timelineList}>
          {sections.map((section, index) => {
            const isActive = index === activeIndex;
            const isComplete = index < activeIndex;

            return (
              <li
                key={section.id}
                className={s.timelineItem}
                data-active={isActive}
                data-complete={isComplete}
              >
                <a
                  href={`#${section.id}`}
                  className={s.timelineLink}
                  aria-current={
                    isActive ? 'location' : undefined
                  }
                >
                  <span
                    className={s.timelineMarker}
                    aria-hidden="true"
                  />

                  <span
                    className={s.timelineNumber}
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <span className={s.timelineTitle}>
                    {section.title}
                  </span>
                </a>
              </li>
            );
          })}
        </ol>
      </nav>

    </aside>
  );
}