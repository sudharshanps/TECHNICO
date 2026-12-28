import React, { createContext, useCallback, useContext, useState } from 'react';

interface WhatsAppContextValue {
  isOpen: boolean;
  productName?: string;
  openWhatsApp: (productName?: string) => void;
  closeWhatsApp: () => void;
}

const WhatsAppContext = createContext<WhatsAppContextValue>({
  isOpen: false,
  openWhatsApp: () => {},
  closeWhatsApp: () => {},
});

export function WhatsAppProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [productName, setProductName] = useState<string | undefined>(undefined);

  const openWhatsApp = useCallback((name?: string) => {
    setProductName(name);
    setIsOpen(true);
  }, []);

  const closeWhatsApp = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <WhatsAppContext.Provider value={{ isOpen, productName, openWhatsApp, closeWhatsApp }}>
      {children}
    </WhatsAppContext.Provider>
  );
}

export function useWhatsApp() {
  return useContext(WhatsAppContext);
}
