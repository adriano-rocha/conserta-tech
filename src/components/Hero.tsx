import WhatsAppCTA from "./WhatsAppCTA";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden px-5 py-14 md:py-20"
      style={{
        background:
          "radial-gradient(circle at 85% 15%, rgba(11,95,255,0.08), transparent 55%), linear-gradient(180deg, #ffffff 0%, #f6f9ff 100%)",
      }}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-9 md:flex-row md:gap-13">
        {/* Texto */}
        <div
          data-aos="fade-right"
          data-aos-duration="700"
          className="max-w-160 text-center md:text-left"
        >
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#E9F1FF] px-3.5 py-1.5 font-body text-xs font-bold text-azul-escuro">
            <span className="h-2 w-2 rounded-full bg-verde-cta shadow-[0_0_0_4px_rgba(22,193,96,0.25)]" />
            Atendimento hoje mesmo
          </span>

          <h1 className="font-display text-3xl font-bold leading-[1.15] text-cinza-escuro md:text-5xl">
            Seu dispositivo quebrou?{" "}
            <span className="text-azul-primario">Consertamos hoje mesmo</span>{" "}
            com garantia.
          </h1>

          <p className="mt-4 font-body text-lg leading-relaxed text-cinza-texto">
            Assistência técnica multimarcas para{" "}
            <strong className="font-semibold text-cinza-escuro">
              celulares, notebooks e tablets
            </strong>
            . Diagnóstico rápido, peças de qualidade e técnicos especializados
            — sem enrolação.
          </p>

          <div className="mt-6 flex flex-col items-center gap-3 md:items-start">
            <WhatsAppCTA
              label="Solicitar Orçamento Grátis"
              className="w-full max-w-95 text-base! py-4! md:w-auto"
            />
            <span className="flex items-center gap-1.5 font-body text-sm text-cinza-texto">
              ✅ Resposta em até 15 minutos
            </span>
          </div>
        </div>

        {/* Vídeo — substitui o cartão de status */}
        <div
          data-aos="fade-left"
          data-aos-duration="700"
          data-aos-delay="150"
          className="w-full max-w-115"
        >
          <div className="overflow-hidden rounded-3xl border border-borda bg-branco shadow-[0_8px_24px_rgba(15,40,90,0.08)]">
            <video
              autoPlay
              muted
              loop
              playsInline
              className="aspect-4/3 w-full object-cover"
            >
              <source src="/hero-reparo.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </div>
    </section>
  );
}