import { projectPhase } from './project-frame';

export const expertiseTiming = { settle: 875, exit: 960, enter: 1010, steps: 1080, end: 1480 };

export function expertiseProgress(scroll: number) {
  return {
    settle: projectPhase(scroll, expertiseTiming.settle, 60),
    exit: projectPhase(scroll, expertiseTiming.exit, 80),
    cardExit: projectPhase(scroll, expertiseTiming.exit, 30),
    intro: projectPhase(scroll, expertiseTiming.enter, 40),
    steps: [0, 1, 2, 3].map(index => projectPhase(scroll, expertiseTiming.steps + index * 90, 80)),
    text: [0, 1, 2, 3].map(index => projectPhase(scroll, expertiseTiming.steps + index * 90 + 20, 60)),
  };
}
