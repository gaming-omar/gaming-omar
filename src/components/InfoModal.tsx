import { X } from 'lucide-react';
import { useEffect } from 'react';
import { TranslationBundle } from '../i18n/translations';

export type InfoModalTopic = 'about' | 'safety' | 'distribution' | 'catalogStatus' | null;

interface InfoModalProps {
  topic: InfoModalTopic;
  t: TranslationBundle;
  onClose: () => void;
}

export function InfoModal({ topic, t, onClose }: InfoModalProps) {
  useEffect(() => {
    if (!topic) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [topic, onClose]);

  if (!topic) return null;

  const contentMap: Record<Exclude<InfoModalTopic, null>, { title: string; body: string }> = {
    about: { title: t.legalModal.aboutTitle, body: t.legalModal.aboutBody },
    safety: { title: t.legalModal.safetyTitle, body: t.legalModal.safetyBody },
    distribution: {
      title: t.legalModal.distributionTitle,
      body: t.legalModal.distributionBody,
    },
    catalogStatus: { title: t.legalModal.catalogTitle, body: t.legalModal.catalogBody },
  };

  const { title, body } = contentMap[topic];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-white/15 bg-[#0D1017] p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id="info-modal-title" className="text-lg font-bold text-white">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.modal.close}
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-[#121722] text-[#D1D5DB] hover:border-white/25 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-[#D1D5DB]">{body}</p>
        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[40px] cursor-pointer items-center justify-center rounded-xl bg-[#1769FF] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2E78FF]"
          >
            {t.modal.close}
          </button>
        </div>
      </div>
    </div>
  );
}
