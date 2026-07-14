import { siteConfig } from "@/data/site-config";

export default function Depoimentos() {
  return (
    <section id="depoimentos" className="bg-cinza-claro px-5 py-16 md:py-21">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-140 text-center" data-aos="fade-up">
          <span className="mb-2.5 inline-block font-body text-xs font-bold uppercase tracking-wide text-azul-primario">
            Depoimentos
          </span>
          <h2 className="font-display text-2xl font-bold text-cinza-escuro md:text-4xl">
            Quem já resolveu com a gente
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {siteConfig.depoimentos.map((depoimento, index) => (
            <div
              key={depoimento.nome}
              data-aos="fade-up"
              data-aos-delay={index * 120}
              className="rounded-2xl border border-borda bg-branco p-6.5"
            >
              <div className="mb-3 font-body text-base tracking-[2px] text-[#F5A623]">
                ★★★★★
              </div>

              <p className="mb-4.5 font-body text-base leading-relaxed text-cinza-escuro">
                “{depoimento.texto}”
              </p>

              <div className="flex items-center gap-3">
                <span className="flex h-10.5 w-10.5 shrink-0 items-center justify-center rounded-full bg-azul-primario font-body text-sm font-bold text-white">
                  {depoimento.nome.charAt(0)}
                </span>
                <div>
                  <strong className="block font-body text-sm font-bold text-cinza-escuro">
                    {depoimento.nome}
                  </strong>
                  <span className="font-body text-xs text-cinza-texto">
                    {depoimento.tipo}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}