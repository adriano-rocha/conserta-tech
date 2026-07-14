import Image from "next/image";

export default function SobreLoja() {
  return (
    <section className="bg-branco px-5 py-16 md:py-21">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-14">
        <div
          data-aos="fade-right"
          data-aos-duration="700"
          className="relative aspect-4/3 w-full overflow-hidden rounded-3xl border border-borda shadow-[0_8px_24px_rgba(15,40,90,0.08)]"
        >
          <Image
            src="/loja.png"
            alt="Fachada da loja ConsertaTech"
            fill
            quality={90}
            sizes="(max-width: 768px) 90vw, 500px"
            className="object-cover"
          />
        </div>

        <div data-aos="fade-left" data-aos-duration="700" data-aos-delay="150">
          <span className="mb-2.5 inline-block font-body text-xs font-bold uppercase tracking-wide text-azul-primario">
            Nossa loja
          </span>
          <h2 className="font-display text-2xl font-bold text-cinza-escuro md:text-4xl">
            Estrutura física para você acompanhar o reparo
          </h2>
          <p className="mt-4 font-body text-base leading-relaxed text-cinza-texto">
            Nossa loja conta com bancada equipada, ferramentas de precisão e
            uma equipe pronta para te atender pessoalmente — sem depender só
            de atendimento remoto.
          </p>
        </div>
      </div>
    </section>
  );
}