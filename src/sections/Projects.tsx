import { useState } from 'react';
import * as m from 'motion/react-m';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { projectCategories, projects } from '../config';
import { requestBooking } from '../hooks/booking';
import { BeforeAfter } from '../components/BeforeAfter';
import { Modal } from '../components/Modal';
import { Photo } from '../components/Photo';
import { ProjectCard } from '../components/ProjectCard';
import { SectionHeading } from '../components/SectionHeading';

export function Projects() {
  const [filter, setFilter] = useState<(typeof projectCategories)[number]>('All');
  const [index, setIndex] = useState<number | null>(null);
  const list = filter === 'All' ? projects : projects.filter((p) => p.category === filter);
  const current = index === null ? null : list[index];
  const step = (d: number) => setIndex((i) => (i! + d + list.length) % list.length);

  if (!projects.length) return null;

  return (
    <section id="work" className="tone-soft panel">
      <div className="shell">
        <SectionHeading eyebrow="Our work" title="From routine service to full refinishing." />

        <div role="group" aria-label="Filter projects by category" className="tabs mb-7">
          {projectCategories.map((c) => (
            <button key={c} type="button" className="tab" aria-pressed={filter === c} onClick={() => setFilter(c)}>
              {c}
            </button>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">{list.length} projects shown</p>

        <ul className="grid auto-rows-[18rem] gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((p, i) => (
            <m.li
              key={`${filter}-${p.id}`}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, delay: i * 0.04 }}
              className={filter !== 'All' ? '' : i === 0 || i === 5 ? 'lg:col-span-2 lg:row-span-2' : i === 3 || i === 4 ? 'lg:col-span-2' : ''}
            >
              <ProjectCard project={p} onOpen={() => setIndex(i)} />
            </m.li>
          ))}
        </ul>
      </div>

      {current && (
        <Modal label={`${current.vehicle} — ${current.service}`} onClose={() => setIndex(null)} className="max-w-4xl">
          <div
            onKeyDown={(e) => {
              if ((e.target as HTMLElement).tagName === 'INPUT') return; // arrows move the slider
              if (e.key === 'ArrowRight') step(1);
              if (e.key === 'ArrowLeft') step(-1);
            }}
          >
            {current.beforeImage || current.sameShotBefore ? (
              <BeforeAfter key={current.id} project={current} />
            ) : (
              <Photo key={current.id} name={current.image} alt={current.alt} width={1100} height={825} sizes="896px" className="aspect-[4/3] w-full object-cover" />
            )}
            <div className="p-5 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-accent-ink">{current.service} · {current.category}</p>
                  <h3 className="mt-1 text-2xl font-extrabold">{current.vehicle}</h3>
                </div>
                {list.length > 1 && (
                  <div className="flex items-center gap-2">
                    <button type="button" className="icon-btn" onClick={() => step(-1)} aria-label="Previous project"><ChevronLeft size={18} aria-hidden /></button>
                    <span className="text-sm text-soft tabular-nums">{index! + 1} / {list.length}</span>
                    <button type="button" className="icon-btn" onClick={() => step(1)} aria-label="Next project"><ChevronRight size={18} aria-hidden /></button>
                  </div>
                )}
              </div>
              <p className="mt-3 text-soft">{current.description}</p>
              <button type="button" className="btn-primary mt-5" onClick={() => { setIndex(null); setTimeout(() => requestBooking(), 50); }}>
                Book similar work <ArrowRight size={16} aria-hidden />
              </button>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
}
