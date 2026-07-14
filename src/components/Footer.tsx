import { siteConfig } from "@/data/site-config";

export default function Footer() {
  const { nome, cnpjFicticio } = siteConfig.empresa;
  const { whatsapp, endereco, horario } = siteConfig.contato;
  const anoAtual = new Date().getFullYear();

  return (
    <footer className="bg-cinza-escuro px-5 pb-6 pt-13.5 text-[#C8CDD6]">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-8.5 md:grid-cols-[2fr_1fr_1fr_1.2fr]">
          {/* Marca */}
          <div>
            <div className="mb-3 font-display text-xl font-extrabold text-branco">
              Conserta<span className="text-[#6FA0FF]">Tech</span>
            </div>
            <p className="font-body text-sm text-[#A5ACB8]">
              Assistência técnica multimarcas especializada em celulares,
              notebooks e tablets, com foco em agilidade e garantia.
            </p>
          </div>

          {/* Institucional */}
          <div>
            <h4 className="mb-4 font-body text-sm font-bold tracking-wide text-branco">
              Institucional
            </h4>
            <ul className="flex flex-col gap-2.5">
              <li>
                <a href="#servicos" className="font-body text-sm text-[#C8CDD6] transition hover:text-branco">
                  Serviços
                </a>
              </li>
              <li>
                <a href="#diferenciais" className="font-body text-sm text-[#C8CDD6] transition hover:text-branco">
                  Diferenciais
                </a>
              </li>
              <li>
                <a href="#depoimentos" className="font-body text-sm text-[#C8CDD6] transition hover:text-branco">
                  Depoimentos
                </a>
              </li>
              <li>
                <a href={`tel:+${whatsapp}`} className="font-body text-sm text-[#C8CDD6] transition hover:text-branco">
                  Fale conosco
                </a>
              </li>
            </ul>
          </div>

          {/* Horário */}
          <div>
            <h4 className="mb-4 font-body text-sm font-bold tracking-wide text-branco">
              Horário
            </h4>
            <ul className="flex flex-col gap-2.5 font-body text-sm text-[#C8CDD6]">
              {horario.map((linha) => (
                <li key={linha}>{linha}</li>
              ))}
            </ul>
          </div>

          {/* Endereço */}
          <div>
            <h4 className="mb-4 font-body text-sm font-bold tracking-wide text-branco">
              Endereço
            </h4>
            <ul className="flex flex-col gap-2.5 font-body text-sm text-[#C8CDD6]">
              <li>{endereco.rua}</li>
              <li>{endereco.bairro}</li>
              <li>{endereco.cep}</li>
            </ul>
          </div>
        </div>

        {/* Linha inferior */}
        <div className="mt-9 flex flex-col items-center gap-2 border-t border-[#333B48] pt-5 text-center font-body text-xs text-[#8A91A0] md:flex-row md:justify-between md:text-left">
          <span>© {anoAtual} {nome}. Todos os direitos reservados.</span>
          <span>{cnpjFicticio}</span>
        </div>
      </div>
    </footer>
  );
}