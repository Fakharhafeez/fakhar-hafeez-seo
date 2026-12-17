import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, ExternalLink, Monitor, Smartphone } from 'lucide-react';

export interface LightboxItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  imageUrl?: string;
  url?: string;
  modeLabel?: string;
}

interface LightboxModalProps {
  items: LightboxItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}) => {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const current = isOpen && activeIndex !== null ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % items.length);
      }
      if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex]);

  if (!isOpen || !current || activeIndex === null) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6"
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="max-w-6xl w-full mx-auto flex items-center justify-between gap-4 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0">
          <p className="text-xs text-[#39C6D8] font-medium truncate">
            {current.subtitle} {current.modeLabel ? `· ${current.modeLabel}` : ''}
          </p>
          <h3 className="font-display text-lg sm:text-xl font-bold truncate">
            {current.title}
          </h3>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="font-mono-tabular text-xs text-slate-400 mr-2">
            {activeIndex + 1} / {items.length}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close fullscreen viewer"
            className="w-10 h-10 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 flex items-center justify-center text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Preview */}
      <div
        className="max-w-5xl w-full mx-auto my-4 flex-1 flex items-center justify-center gap-3 sm:gap-5 min-h-0"
        onClick={(e) => e.stopPropagation()}
      >
        {items.length > 1 && (
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
            aria-label="Previous item"
            className="hidden sm:flex w-11 h-11 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 items-center justify-center text-white shrink-0 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        <div className="w-full h-full max-h-[70vh] rounded-2xl border border-white/15 bg-[#11182B] overflow-hidden flex flex-col items-center justify-center p-4 sm:p-8">
          {current.imageUrl ? (
            <img
              src={current.imageUrl}
              alt={current.title}
              referrerPolicy="no-referrer"
              className="max-h-full max-w-full object-contain rounded-lg"
            />
          ) : (
            <div className="text-center space-y-4 max-w-md py-10">
              <div className="w-14 h-14 mx-auto rounded-xl border border-white/10 bg-[#0B1020] flex items-center justify-center text-[#4D7CFE]">
                {current.modeLabel?.toLowerCase().includes('mobile') ? (
                  <Smartphone className="w-6 h-6" />
                ) : (
                  <Monitor className="w-6 h-6" />
                )}
              </div>
              <p className="font-display text-lg font-semibold text-white">
                {current.title}
              </p>
              <p className="text-sm text-slate-300 leading-relaxed">
                {current.description}
              </p>
              <p className="text-xs text-slate-400">
                Screenshot placeholder — add your real image path in{' '}
                <code className="font-mono-tabular text-[#39C6D8]">
                  src/data/portfolioData.ts
                </code>
                .
              </p>
            </div>
          )}
        </div>

        {items.length > 1 && (
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
            aria-label="Next item"
            className="hidden sm:flex w-11 h-11 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 items-center justify-center text-white shrink-0 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Caption Bar */}
      <div
        className="max-w-5xl w-full mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-300"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="max-w-2xl">{current.description}</p>
        <div className="flex items-center gap-3 shrink-0">
          {items.length > 1 && (
            <div className="flex sm:hidden items-center gap-2">
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
                className="px-3 py-1.5 rounded-lg border border-white/15 bg-white/5 text-white"
              >
                Prev
              </button>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                className="px-3 py-1.5 rounded-lg border border-white/15 bg-white/5 text-white"
              >
                Next
              </button>
            </div>
          )}
          {current.url && (
            <a
              href={current.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#39C6D8] hover:underline font-medium"
            >
              <span>Open Live URL</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
