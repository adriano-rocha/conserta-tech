import { siteConfig } from "@/data/site-config";

type WhatsAppCTAProps = {
  variant?: "primary" | "outline";
  label?: string;
  className?: string;
};

export default function WhatsAppCTA({
  variant = "primary",
  label = "Falar no WhatsApp",
  className = "",
}: WhatsAppCTAProps) {
  const { whatsapp, whatsappMensagem } = siteConfig.contato;
  const href = `https://wa.me/${whatsapp}?text=${encodeURIComponent(whatsappMensagem)}`;

  const baseStyles =
    "inline-flex items-start gap-2.5 rounded-xl font-body font-bold transition-all duration-200 ease-out";

  const variantStyles =
    variant === "primary"
      ? "bg-verde-cta text-branco px-7 py-3.5 text-base shadow-lg shadow-verde-cta/35 hover:bg-verde-cta-hover hover:-translate-y-0.5 hover:shadow-xl hover:shadow-verde-cta-hover/45"
      : "bg-transparent text-azul-primario border-2 border-azul-primario px-6 py-3 text-sm hover:bg-azul-primario hover:text-branco hover:-translate-y-0.5";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${baseStyles} ${variantStyles} ${className}`}
      aria-label={label}
    >
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="shrink-0"
      >
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.48 1.32 4.99L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 1.67c2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.42 5.82c0 4.55-3.7 8.24-8.25 8.24a8.3 8.3 0 0 1-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.22 8.22 0 0 1-1.26-4.39c0-4.55 3.7-8.23 8.26-8.23Zm-2.42 4.7c-.16 0-.42.06-.64.3-.22.24-.85.83-.85 2.03 0 1.2.87 2.35.99 2.51.12.16 1.7 2.6 4.13 3.64.58.25 1.03.4 1.38.51.58.18 1.11.16 1.53.1.47-.07 1.44-.59 1.64-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28-.24-.12-1.44-.71-1.66-.79-.22-.08-.38-.12-.55.12-.16.24-.63.79-.77.95-.14.16-.28.18-.52.06-.24-.12-1.01-.37-1.93-1.19-.71-.63-1.19-1.42-1.33-1.66-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.55-1.34-.76-1.83-.2-.48-.4-.42-.55-.42Z" />
      </svg>
      {label}
    </a>
  );
}
