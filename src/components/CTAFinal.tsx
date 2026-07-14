import WhatsAppCTA from "./WhatsAppCTA";

export default function CTAFinal() {
  return (
    <section
      className="px-5 py-16 text-center md:py-21"
      style={{
        background:
          "linear-gradient(135deg, var(--color-azul-primario), var(--color-azul-escuro))",
      }}
    >
      <div
        data-aos="zoom-in"
        data-aos-duration="700"
        className="mx-auto flex max-w-6xl flex-col items-center gap-6"
      >
        <h2 className="font-display text-2xl font-bold text-branco md:text-4xl">
          Não perca tempo com o dispositivo quebrado
        </h2>
        <p className="max-w-130 font-body text-base text-[#DCE7FF]">
          Fale agora com um especialista e receba seu orçamento gratuito em
          minutos.
        </p>
        <WhatsAppCTA label=" Quero meu orçamento agora" />
      </div>
    </section>
  );
}