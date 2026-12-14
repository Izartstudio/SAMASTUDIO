/* eslint-disable @next/next/no-img-element */
import { memo } from 'react';
import s from './studio-home.module.css';

function StudioLoader() {
  return <div className={s.loader} aria-hidden="true">
    <svg className={s.loaderDrawing} viewBox="0 0 1440 900" fill="none">
      <g className={s.loaderDraft}>
        <g className={s.loaderGuides}>
          <path d="M235 195.67H1203 M235 741.51H1203" pathLength="1" />
          <path d="M595.2 114.07 345.7 800.2 M1071.4 100V800.2" pathLength="1" />
        </g>
        <path className={s.loaderWash} d="M565.46 195.67H1071.4V741.51H944.66V516.57H716.66V741.51H367.2Z" />
        <path className={s.loaderOutline} d="M367.2 741.51 565.46 195.67H1071.4V741.51H944.66V516.57H716.66V741.51Z" pathLength="1" />
        <g className={s.loaderMarks}>
          <path d="M1059.4 195.67H1083.4 M1071.4 183.67V207.67 M355.2 741.51H379.2 M367.2 729.51V753.51" />
        </g>
      </g>
    </svg>
    <div className={s.loaderCaption}>
      <img src="/studio/wordmark-accent.svg" alt="" width="132" height="20" />
      <span>ARCHITECTURE / INTERIORS</span>
    </div>
  </div>;
}

export default memo(StudioLoader);
