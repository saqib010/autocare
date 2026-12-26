import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import type { Project } from '../config';
import { Photo } from './Photo';

export function BeforeAfter({ project }: { project: Project }) {
  const [pos, setPos] = useState(50);
  const size = { width: 1100, height: 825, sizes: '(min-width:1024px) 896px, 96vw' };
  return (
    <div className="relative aspect-[4/3] select-none overflow-hidden bg-night">
      <Photo name={project.image} alt={`After: ${project.alt}`} {...size} className="absolute inset-0 size-full object-cover" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Photo
          name={project.beforeImage ?? project.image}
          alt={project.beforeImage ? `Before: ${project.vehicle}` : `Before: ${project.vehicle}`}
          {...size}
          className={`size-full object-cover ${project.beforeImage ? '' : 'sim-before'}`}
        />
      </div>
      <span className="absolute bottom-3 left-3 rounded bg-night/85 px-2 py-1 text-xs font-bold text-white">Before</span>
      <span className="absolute right-3 bottom-3 rounded bg-night/85 px-2 py-1 text-xs font-bold text-white">After</span>
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Compare before and after"
        className="peer absolute inset-0 z-10 size-full cursor-ew-resize opacity-0"
      />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 w-0.5 bg-white peer-focus-visible:bg-accent" style={{ left: `${pos}%` }}>
        <span className="absolute top-1/2 left-1/2 flex size-10 -translate-1/2 items-center justify-center rounded-full bg-white text-night shadow-lg">
          <MoveHorizontal size={18} />
        </span>
      </div>
    </div>
  );
}
