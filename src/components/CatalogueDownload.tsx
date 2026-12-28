import { Download, FileText, Info, MessageCircle } from 'lucide-react';
import { CATALOGUES } from '../data/catalogues';
import { useWhatsApp } from '../context/WhatsAppContext';

export function CatalogueDownload({ compact = false }: { compact?: boolean }) {
  const { openWhatsApp } = useWhatsApp();
  const visible = compact ? [CATALOGUES[0]] : CATALOGUES;

  return (
    <div className={`grid gap-6 ${compact ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-2'}`}>
      {visible.map((cat) => (
        <div
          key={cat.id}
          className={`flex flex-col overflow-hidden rounded-xl border bg-white transition-shadow hover:shadow-elevated sm:flex-row ${
            cat.status === 'available' ? 'border-[#B0CAE7]' : 'border-[#DCE5F0]'
          }`}
        >
          <div className="relative h-52 shrink-0 overflow-hidden bg-[#0B2545] sm:h-auto sm:w-52">
            <img
              src={cat.coverImage}
              alt={cat.title}
              className="h-full w-full object-cover opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#051527]/90 via-[#0B2545]/40 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <span className="inline-flex items-center gap-1 rounded bg-[#93C5FD] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0B2545]">
                <FileText className="h-3 w-3" />
                {cat.pages} Pages
              </span>
              <p className="mt-1.5 text-xs font-medium text-white/85">{cat.manufacturer}</p>
            </div>
          </div>

          <div className="flex flex-1 flex-col justify-between p-6">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#1D63B8]">
                {cat.subtitle}
              </p>
              <h3 className="mt-1.5 text-lg font-bold text-[#0F1D2E]">{cat.title}</h3>
              <p className="mt-2.5 text-xs leading-relaxed text-[#52657A]">{cat.description}</p>
              {cat.note && (
                <div className="mt-3 flex items-start gap-2 rounded-md border border-amber-200 bg-amber-50 p-3 text-[11.5px] leading-relaxed text-amber-900">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>{cat.note}</span>
                </div>
              )}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              {cat.status === 'available' && cat.fileUrl ? (
                <>
                  <a
                    href={cat.fileUrl}
                    download
                    className="btn-primary px-5 py-2.5 text-xs"
                  >
                    <Download className="h-4 w-4" />
                    Download PDF ({cat.fileSize})
                  </a>
                  <a
                    href={cat.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline px-4 py-2.5 text-xs"
                  >
                    Preview
                  </a>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => openWhatsApp('Shimadzu Electronic Balances Catalogue')}
                  className="btn-outline px-5 py-2.5 text-xs"
                >
                  <MessageCircle className="h-4 w-4 text-[#128C7E]" />
                  Confirm Availability via WhatsApp
                </button>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
