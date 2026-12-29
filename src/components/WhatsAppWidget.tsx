import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, MessageCircle, Phone, X } from 'lucide-react';
import { SITE_CONFIG, getWhatsAppUrl } from '../config/site';
import { useWhatsApp } from '../context/WhatsAppContext';

export function WhatsAppWidget() {
  const { isOpen, productName, openWhatsApp, closeWhatsApp } = useWhatsApp();
  const panelRef = useRef<HTMLDivElement>(null);
  const [hideOnMobileHero, setHideOnMobileHero] = useState(false);

  // On narrow mobile screens (<640px), the Hero already has a prominent "WhatsApp Desk" button.
  // Hide the floating trigger while at the very top of the page so it never overlaps hero thumbnails.
  useEffect(() => {
    const updateVisibility = () => {
      const isMobile = window.innerWidth < 640;
      setHideOnMobileHero(isMobile && window.scrollY < 220);
    };
    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    window.addEventListener('resize', updateVisibility);
    return () => {
      window.removeEventListener('scroll', updateVisibility);
      window.removeEventListener('resize', updateVisibility);
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeWhatsApp();
    };
    const onClickOutside = (e: MouseEvent) => {
      if (isOpen && panelRef.current && !panelRef.current.contains(e.target as Node)) {
        closeWhatsApp();
      }
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, [isOpen, closeWhatsApp]);

  return (
    <div className="fixed bottom-4 left-4 z-50 flex flex-col items-start gap-3 sm:bottom-5 sm:left-5" ref={panelRef}>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="false"
            aria-label="Connect with TECHNICO on WhatsApp"
            className="w-[330px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-[#DCE5F0] bg-white shadow-elevated"
          >
            <div className="flex items-start justify-between bg-[#0B2545] px-5 py-4 text-white">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#93C5FD]">
                  Direct Business Desk
                </p>
                <h3 className="mt-0.5 text-base font-bold text-white">Connect with TECHNICO</h3>
              </div>
              <button
                type="button"
                onClick={closeWhatsApp}
                aria-label="Close WhatsApp contact popup"
                className="rounded-md p-1 text-white/75 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-4">
              {productName ? (
                <div className="mb-3 rounded-md border border-[#B0CAE7] bg-[#EEF4FA] px-3 py-2 text-xs text-[#0F1D2E]">
                  <span className="font-semibold text-[#1D63B8]">Enquiring about:</span>{' '}
                  <span>{productName}</span>
                </div>
              ) : (
                <p className="mb-3 text-xs leading-relaxed text-[#52657A]">
                  Choose a business contact below to start a WhatsApp conversation for specifications and quotations.
                </p>
              )}

              <div className="space-y-2.5">
                {SITE_CONFIG.contacts.map((contact) => (
                  <div
                    key={contact.id}
                    className="rounded-lg border border-[#DCE5F0] bg-[#F4F7FB]/80 p-3.5 transition-colors hover:border-[#1D63B8]/40 hover:bg-white"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-bold text-[#0F1D2E]">{contact.name}</p>
                        <p className="text-[11px] font-medium text-[#52657A]">{contact.role}</p>
                        <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-[#0B2545]">
                          <Phone className="h-3 w-3 text-[#1D63B8]" />
                          WhatsApp: {contact.phone}
                        </p>
                      </div>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1D63B8]/10 text-[#1D63B8]">
                        <MessageCircle className="h-4 w-4" />
                      </span>
                    </div>
                    <div className="mt-3 flex gap-2">
                      <a
                        href={getWhatsAppUrl(contact.whatsappNumber, productName)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md bg-[#128C7E] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0e7266]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        Chat on WhatsApp
                        <ExternalLink className="h-3 w-3 opacity-80" />
                      </a>
                      <a
                        href={`tel:+${contact.whatsappNumber}`}
                        aria-label={`Call ${contact.name}`}
                        className="inline-flex items-center justify-center rounded-md border border-[#B0CAE7] bg-white px-2.5 py-2 text-xs font-semibold text-[#0B2545] transition-colors hover:bg-[#EEF4FA]"
                      >
                        <Phone className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {(isOpen || !hideOnMobileHero) && (
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.18 }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            type="button"
            onClick={() => (isOpen ? closeWhatsApp() : openWhatsApp())}
            aria-label="Open WhatsApp contact options"
            className="group relative flex items-center gap-2.5 rounded-full bg-[#1D63B8] py-3.5 pl-4 pr-5 text-sm font-semibold text-white shadow-elevated transition-colors hover:bg-[#0B2545]"
          >
            <span className="relative flex h-5 w-5 items-center justify-center">
              {!isOpen && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#93C5FD] opacity-45" />
              )}
              <MessageCircle className="relative h-5 w-5" />
            </span>
            <span className="hidden sm:inline">WhatsApp Us</span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
