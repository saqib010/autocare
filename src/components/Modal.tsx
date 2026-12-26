import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

/** Native <dialog>: focus trapping, Escape and focus return come from the browser. */
export function Modal({ label, onClose, children, className = 'max-w-2xl' }: { label: string; onClose: () => void; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current!;
    if (!d.open) d.showModal();
    return () => d.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      className={`card relative max-h-[92dvh] w-[calc(100%-1.5rem)] overflow-y-auto p-0 ${className}`}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      <button type="button" onClick={onClose} className="icon-btn absolute top-3 right-3 z-20 bg-surface" aria-label="Close">
        <X size={20} aria-hidden />
      </button>
      {children}
    </dialog>
  );
}
