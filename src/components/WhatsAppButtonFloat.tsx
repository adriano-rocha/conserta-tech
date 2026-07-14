"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/data/site-config";

export default function WhatsAppButtonFloat() {
  const [visible, setVisible] = useState(false);
  const { whatsapp, whatsappMensagem } = siteConfig.contato;
  const href = `https://wa.me/${whatsapp}?text=${encodeURIComponent(whatsappMensagem)}`;

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 300);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className={`fixed bottom-5 right-5 z-50 flex h-15 w-15 items-center justify-center rounded-full bg-verde-cta text-branco shadow-xl shadow-cinza-escuro/30 transition-all duration-300 ease-out hover:scale-108 hover:bg-verde-cta-hover ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-20 opacity-0"
      }`}
    >
      <svg width="30" height="30" viewBox="0 0 32 32" fill="#fff" aria-hidden="true">
        <path d="M16.001 3C9.373 3 4 8.373 4 15c0 2.386.7 4.61 1.91 6.475L4 29l7.723-1.867A11.93 11.93 0 0 0 16.001 27C22.629 27 28 21.627 28 15S22.629 3 16.001 3zm0 21.75c-1.94 0-3.75-.52-5.31-1.43l-.38-.22-4.58 1.107 1.13-4.47-.25-.4A9.71 9.71 0 0 1 5.25 15c0-5.93 4.82-10.75 10.75-10.75S26.75 9.07 26.75 15 21.93 24.75 16 24.75zm5.86-8.06c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.71.16-.21.32-.82 1.04-1 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.6-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.55.16-.19.21-.32.32-.53.11-.21.05-.4-.02-.55-.08-.16-.71-1.72-.98-2.35-.26-.62-.52-.54-.71-.55h-.61c-.21 0-.55.08-.84.4-.29.32-1.1 1.07-1.1 2.62 0 1.54 1.12 3.03 1.28 3.24.16.21 2.2 3.36 5.33 4.71.75.32 1.33.51 1.79.66.75.24 1.44.2 1.98.12.6-.09 1.89-.77 2.16-1.51.27-.75.27-1.39.19-1.51-.08-.13-.29-.21-.61-.37z" />
      </svg>
    </a>
  );
}