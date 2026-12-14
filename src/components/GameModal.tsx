import { useEffect } from 'react';
import { X } from 'lucide-react';

interface GameModalProps {
  open: boolean;
  onClose: () => void;
}

export default function GameModal({ open, onClose }: GameModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-[#0a1428]"
      role="dialog"
      aria-modal="true"
      aria-label="Sky Pilot 737 game"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close game"
        className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition-colors duration-150 hover:bg-white/25"
      >
        <X size={22} strokeWidth={2.25} aria-hidden="true" />
      </button>
      <iframe
        src="/game/sky-pilot-737.html"
        title="Sky Pilot 737 — 3D airplane game"
        className="h-full w-full border-0"
        allow="autoplay; fullscreen"
        allowFullScreen
      />
    </div>
  );
}
