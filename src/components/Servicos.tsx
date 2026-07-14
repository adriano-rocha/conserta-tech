import { siteConfig } from "@/data/site-config";

const emojis = {
  phone: "📱",
  laptop: "💻",
  tablet: "📟",
};

export default function Servicos() {
  return (
    <section id="servicos" className="bg-branco px-5 py-16 md:py-21">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-140 text-center" data-aos="fade-up">
          <span className="mb-2.5 inline-block font-body text-xs font-bold uppercase tracking-wide text-azul-primario">
            Nossos serviços
          </span>
          <h2 className="font-display text-2xl font-bold text-cinza-escuro md:text-4xl">
            Conserto multimarcas para todo tipo de dispositivo
          </h2>
          <p className="mt-2.5 font-body text-base text-cinza-texto">
            Atendemos as principais marcas do mercado com peças originais ou
            compatíveis de alta qualidade.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5.5 md:grid-cols-3">
          {siteConfig.servicos.map((servico, index) => (
            <article
              key={servico.titulo}
              data-aos="fade-up"
              data-aos-delay={index * 120}
              className="flex flex-col gap-3.5 rounded-2xl border border-borda bg-branco p-7.5 transition-all duration-200 hover:-translate-y-1.5 hover:border-azul-primario hover:shadow-[0_8px_24px_rgba(15,40,90,0.08)]"
            >
              <span
                className={`flex h-13 w-13 items-center justify-center rounded-[14px] text-2xl text-white ${
                  index % 2 === 0 ? "bg-azul-primario" : "bg-verde-cta"
                }`}
              >
                {emojis[servico.icone as keyof typeof emojis]}
              </span>

              <h3 className="font-display text-xl font-bold text-cinza-escuro">
                {servico.titulo}
              </h3>

              <ul className="mt-1 flex flex-col gap-2">
                {servico.itens.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 font-body text-sm text-cinza-texto"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={3}
                      className="shrink-0 text-verde-cta"
                      aria-hidden="true"
                    >
                      <path d="M5 12l5 5L20 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}