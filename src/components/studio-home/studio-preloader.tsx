/* eslint-disable @next/next/no-img-element */
import { memo, useId } from 'react';
import s from './studio-preloader.module.css';

function StudioPreloader({ entrance }: { entrance: 'pending' | 'playing' | 'complete' }) {
  const apertureId = useId();
  return <div className={s.preloader} data-state={entrance} aria-hidden="true">
    <svg className={s.paper} width="100%" height="100%">
      <defs>
        <mask id={apertureId} maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%" style={{ maskType: 'luminance' }}>
          <rect width="100%" height="100%" fill="white" />
          <svg className={s.aperture} viewBox="0 0 1000 1000" preserveAspectRatio="none">
            <g className={s.imageReveal} fill="black">
              <path className={s.desktopOutline} d="M281.5 0H1000V1000H820.02V587.9H496.25V1000H0Z" />
              <path className={s.mobileOutline} d="M281.5 0H1000V1000H872.09V571.43H500V1000H0Z" />
            </g>
          </svg>
        </mask>
      </defs>
      <rect width="100%" height="100%" fill="#f5f4ef" mask={`url(#${apertureId})`} />
    </svg>
    <div className={s.corner}><img src="/studio/wordmark.svg" alt="" width="208" height="31" /></div>
    <svg className={s.drawing} viewBox="0 0 1000 1000" preserveAspectRatio="none" fill="none">
      <path className={s.desktopOutline} pathLength="1" d="M281.5 0H1000V1000H820.02V587.9H496.25V1000H0Z" />
      <path className={s.mobileOutline} pathLength="1" d="M281.5 0H1000V1000H872.09V571.43H500V1000H0Z" />
    </svg>
    <div className={s.bottom}><span>A CONSIDERED PRACTICE.</span><span className={s.rule} /><span>NEW DELHI — INDIA</span></div>
  </div>;
}

export default memo(StudioPreloader);
