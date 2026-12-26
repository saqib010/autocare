import { ArrowUpRight } from 'lucide-react';
import type { Project } from '../config';
import { Photo } from './Photo';

export function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const compare = project.beforeImage || project.sameShotBefore;
  return (
    <button type="button" onClick={onOpen} className="group relative block size-full cursor-pointer overflow-hidden rounded-3xl bg-night text-left transition duration-300 hover:shadow-2xl hover:shadow-black/30" aria-haspopup="dialog">
      <Photo name={project.image} alt={project.alt} width={1100} height={825} sizes="(min-width:1024px) 45vw, (min-width:640px) 48vw, 92vw" className="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-110" />
      <span aria-hidden className="absolute inset-0 bg-linear-to-t from-black/85 via-black/20 to-transparent" />
      <span className="absolute top-3.5 left-3.5 flex gap-2">
        <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-night">{project.category}</span>
        {compare && <span className="rounded-full bg-[#d81e2c] px-3 py-1 text-xs font-bold text-white">Before / After</span>}
      </span>
      <span aria-hidden className="absolute top-3.5 right-3.5 flex size-11 items-center justify-center rounded-full bg-white text-night transition duration-300 group-hover:rotate-45 group-hover:bg-[#d81e2c] group-hover:text-white">
        <ArrowUpRight size={20} />
      </span>
      {/* frosted name plate */}
      <span className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/20 bg-black/35 p-4 text-white backdrop-blur-md transition duration-300 group-hover:bg-black/60">
        <span className="block font-display text-lg leading-snug font-bold">{project.vehicle}</span>
        <span className="block text-sm text-white/80">{project.service}</span>
      </span>
    </button>
  );
}
