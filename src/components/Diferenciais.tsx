import { siteConfig } from "@/data/site-config";

const emojis = {
  clock: "⏱️",
  shield: "🛡️",
  settings: "⚙️",
  graduation: "🎓",
};

export default function Diferenciais() {
  return (
    <section id="diferenciais" className="bg-cinza-claro px-5 py-16 md:py-21">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-140 text-center" data-aos="fade-up">
          <span className="mb-2.5 inline-block font-body text-xs font-bold uppercase tracking-wide text-azul-primario">
            Por que a ConsertaTech
          </span>
          <h2 className="font-display text-2xl font-bold text-cinza-escuro md:text-4xl">
            Rapidez e confiança em cada reparo
          </h2>
          <p className="mt-2.5 font-body text-base text-cinza-texto">
            Sabemos que quebrar o aparelho no meio do dia é urgente. Por isso,
            agilizamos cada etapa do atendimento.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4.5 md:grid-cols-4">
          {siteConfig.diferenciais.map((item, index) => (
            <div
              key={item.titulo}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className="rounded-2xl border border-borda bg-branco p-6 text-center transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(15,40,90,0.08)]"
            >
              <span
                className={`mx-auto mb-3.5 flex h-9.5 w-9.5 items-center justify-center rounded-[10px] text-white ${
                  index % 2 === 0 ? "bg-azul-primario" : "bg-verde-cta"
                }`}
              >
                {emojis[item.icone as keyof typeof emojis]}
              </span>
              <h3 className="font-body text-base font-bold text-cinza-escuro">
                {item.titulo}
              </h3>
              <p className="mt-1.5 font-body text-sm text-cinza-texto">
                {item.descricao}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}