import { memo } from 'react';
import { mix, phase } from './scroll-story';
import { projectFrame, projectPhase } from './project-frame';
import { showcaseScene } from './showcase-scene';
import { finalGrid } from './final-grid';
import { foundersScene, founderShapes } from './founders-scene';
import { minimizedProject } from './project-exit';
import { contactScene, contactShape } from './contact-scene';
import s from './studio-home.module.css';

function ArchitecturalGrid({ scroll, viewport, connectedPeople = false }: { scroll: number; viewport: { left: number; right: number }; connectedPeople?: boolean }) {
  const straighten = phase(scroll, 15, 55);
  const expand = phase(scroll, 135, 45);
  const rise = phase(scroll, 95, 40);
  const middle = phase(scroll, 105, 35);
  const frame = projectFrame(scroll);
  const scene = showcaseScene(scroll);
  const founders = foundersScene(scroll, connectedPeople);
  const contact = contactScene(scroll);
  const cardForms = scene.images.map((_, index) => index === 0 ? projectPhase(scroll, 394, 26) : projectPhase(scene.travel, index - .9, .65));
  const endGrid = finalGrid(scroll, scene.images[3]);
  const exitFrame = minimizedProject(scroll, scene.images[3]);
  const projects = frame.progress;
  const originalColumns = [mix(mix(595.2, 368, straighten), 229, projects), frame.right, 945, mix(1071, 1206, projects)];
  const columns = scene.columns.map((x, index) => {
    if (index < 2) return scene.expansion > 0 ? x : originalColumns[index];
    if (index < 4) return mix(originalColumns[index], x, scene.expansion);
    return x;
  });
  const top = mix(100, 0, expand);
  const bottom = mix(800, 900, expand);
  const doorTop = mix(mix(516.57, 100, rise), 0, expand);
  const left = viewport.left;
  const right = viewport.right;
  const originalRows = [mix(195.67, 236, expand), projects > 0 ? frame.top : mix(364.6, 405, expand), projects > 0 ? frame.bottom : mix(516.57, 557, expand), projects > 0 ? frame.lower : mix(741.51, 782, expand)];
  const rows = scene.rows.map((y, index) => index < 4 ? mix(originalRows[index], y, scene.expansion) : y);
  const uniqueLine = (values: number[], index: number) => values.slice(0, index).reduce((opacity, previous) => Math.min(opacity, Math.abs(values[index] - previous) / 6), 1);
  const verticalBounds = (index: number) => {
    const project = Math.floor(index / 2);
    const image = scene.images[project];
    const edge = scene.columns[index];
    const cardAtEdge = edge >= image.card.x - .01 && edge <= image.card.x + image.card.width + .01;
    return {
      top: image.y + (cardAtEdge ? Math.min(0, image.card.y - image.y) * cardForms[project] : 0),
      bottom: image.y + image.height + (cardAtEdge ? Math.max(0, image.card.y + image.card.height - image.y - image.height) * cardForms[project] : 0),
    };
  };

  return <svg className={s.grid} viewBox="0 0 1440 900" fill="none" aria-hidden="true">
    <defs>
      <clipPath id="studio-maitrayee-reveal" clipPathUnits="userSpaceOnUse"><rect width={401 * founders.maitrayee} height={310 * founders.maitrayee} /></clipPath>
      <clipPath id="studio-sid-reveal" clipPathUnits="userSpaceOnUse"><rect x={401 * (1 - founders.sid)} y={310 * (1 - founders.sid)} width={401 * founders.sid} height={310 * founders.sid} /></clipPath>
      <clipPath id="studio-contact-reveal" clipPathUnits="userSpaceOnUse"><rect x="0" y={525 * (1 - contact.block)} width={675 * contact.block} height={525 * contact.block} /></clipPath>
      <mask id="studio-scene-grid-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1440" height="900">
        <rect width="1440" height="900" fill="white" />
        {scene.images.map((image, index) => image.visible && <g key={index}>
          <rect x={(index === 3 ? exitFrame.x : image.x) + .5} y={(index === 3 ? exitFrame.y : image.y) + .5} width={Math.max(0, (index === 3 ? exitFrame.width : image.width) - 1)} height={Math.max(0, (index === 3 ? exitFrame.height : image.height) - 1)} fill="black" />
          {scene.expansion > 0 && <rect x={image.card.x + .5} y={image.card.y + .5 + 16 * scene.expertise.cardExit} width={Math.max(0, (image.card.width - 1) * cardForms[index])} height={image.card.height - 1} fill="black" opacity={1 - scene.expertise.cardExit} />}
        </g>)}
        <g transform="translate(309 187)"><path d={founderShapes.maitrayee} fill="black" clipPath="url(#studio-maitrayee-reveal)" /></g>
        <g transform="translate(730 402)"><path d={founderShapes.sid} fill="black" clipPath="url(#studio-sid-reveal)" /></g>
        <g transform="translate(603 187)"><path d={contactShape} fill="black" clipPath="url(#studio-contact-reveal)" /></g>
      </mask>
      <linearGradient id="studio-horizontal" gradientUnits="userSpaceOnUse" x1={left} x2={right}><stop stopColor="#fff" stopOpacity="0" /><stop offset=".18" stopColor="#fff" stopOpacity=".25" /><stop offset=".82" stopColor="#fff" stopOpacity=".25" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
      <linearGradient id="studio-vertical" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="900"><stop stopColor="#fff" stopOpacity="0" /><stop offset=".18" stopColor="#fff" stopOpacity=".25" /><stop offset=".82" stopColor="#fff" stopOpacity=".25" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
    </defs>
    <g className={s.entranceGrid} strokeWidth=".7" opacity={1 - scene.expertise.settle} mask={scene.expansion > 0 ? 'url(#studio-scene-grid-mask)' : undefined}>
      {rows.map((y, index) => {
        const project = Math.floor(index / 2);
        const image = scene.images[project];
        const photoRight = image.x + image.width;
        const cardAtEdge = y >= image.card.y && y <= image.card.y + image.card.height;
        const edgeRight = photoRight + (cardAtEdge ? Math.max(0, image.card.x + image.card.width - photoRight) * cardForms[project] : 0);
        // End each stroke at the photo, extending only under an actual card.
        return <line pathLength="1" key={index}
          x1={index < 4 ? mix(left, image.x, scene.expansion) : image.x}
          x2={index < 4 ? mix(right, edgeRight, scene.expansion) : edgeRight}
          y1={y} y2={y} stroke="url(#studio-horizontal)"
          opacity={index < 4 ? mix(uniqueLine(originalRows, index) * (index === 1 ? middle : 1), 1, scene.expansion) : scene.expansion} />;
      })}
      <line pathLength="1" x1={columns[0]} y1={mix(mix(114.07, top, straighten), verticalBounds(0).top, scene.expansion)} x2={scene.expansion > 0 ? columns[0] : mix(mix(345.7, 368, straighten), 229, projects)} y2={mix(bottom, verticalBounds(0).bottom, scene.expansion)} stroke="url(#studio-vertical)" />
      {columns.slice(1).map((x, index) => {
        const bounds = verticalBounds(index + 1);
        return <line pathLength="1" key={index} x1={x} x2={x} y1={mix(index === 2 ? top : doorTop, bounds.top, scene.expansion)} y2={mix(bottom, bounds.bottom, scene.expansion)} stroke="url(#studio-vertical)" opacity={uniqueLine(columns, index + 1)} />;
      })}
    </g>
    <g stroke="white" strokeWidth=".7" opacity={scene.expertise.settle * .25} mask="url(#studio-scene-grid-mask)">
      <line x1={endGrid.left} x2={endGrid.left} y1={endGrid.verticalStart} y2={endGrid.verticalEnd} />
      <line x1={endGrid.right} x2={endGrid.right} y1={endGrid.verticalStart} y2={endGrid.verticalEnd} />
      <line x1={endGrid.start} x2={endGrid.end} y1={endGrid.top} y2={endGrid.top} />
      <line x1={endGrid.start} x2={endGrid.end} y1={endGrid.bottom} y2={endGrid.bottom} />
      <line x1={endGrid.middleStart} x2={endGrid.middleEnd} y1={endGrid.middle} y2={endGrid.middle} opacity={endGrid.middleOpacity} />
      {endGrid.branches.map((branch, index) => <line key={`expertise-branch-${index}`} x1={branch.x} x2={branch.x} y1={branch.top} y2={branch.bottom} opacity={branch.opacity} />)}
    </g>
  </svg>;
}

export default memo(ArchitecturalGrid);
