export const siteConfig = {
  empresa: {
    nome: "ConsertaTech",
    slogan: "Assistência técnica multimarcas — celulares, notebooks e tablets",
    cnpjFicticio: "CNPJ fictício para fins de demonstração — 00.000.000/0001-00",
  },
  contato: {
    telefoneExibicao: "(11) 99999-9999",
    whatsapp: "5511999999999",
    whatsappMensagem:
      "Olá, vim pelo site e preciso de um orçamento para o conserto do meu aparelho.",
    endereco: {
      rua: "Rua das Oficinas, 245",
      bairro: "Bairro Centro — São Paulo/SP",
      cep: "CEP 01000-000",
    },
    horario: [
      "Segunda a Sexta: 08h às 19h",
      "Sábado: 09h às 14h",
      "Domingo: Fechado",
    ],
  },
  diferenciais: [
    {
      icone: "clock",
      titulo: "Orçamento em 15 min",
      descricao: "Diagnóstico rápido, sem enrolação e sem compromisso.",
    },
    {
      icone: "shield",
      titulo: "Garantia de 3 Meses",
      descricao: "Todo serviço realizado sai com garantia por escrito.",
    },
    {
      icone: "settings",
      titulo: "Peças de Alta Qualidade",
      descricao: "Componentes selecionados para durabilidade real.",
    },
    {
      icone: "graduation",
      titulo: "Técnicos Especializados",
      descricao: "Equipe treinada em todas as marcas do mercado.",
    },
  ],
  servicos: [
    {
      icone: "phone",
      titulo: "Conserto de Celulares",
      itens: ["Troca de telas", "Substituição de baterias", "Reparo de conectores"],
    },
    {
      icone: "laptop",
      titulo: "Manutenção de Notebooks",
      itens: ["Formatação e otimização", "Upgrade e troca de SSD", "Limpeza e reparo de placa-mãe"],
    },
    {
      icone: "tablet",
      titulo: "Reparo de Tablets",
      itens: ["Troca de vidro e tela", "Conserto de botões", "Correção de sistema"],
    },
  ],
  depoimentos: [
    {
      nome: "Mariana S.",
      tipo: "Cliente — Celular",
      texto:
        "Levei o celular de manhã com a tela quebrada e já peguei consertado na hora do almoço. Atendimento rápido e honesto.",
    },
    {
      nome: "Ricardo A.",
      tipo: "Cliente — Notebook",
      texto:
        "Meu notebook estava travando toda hora. Trocaram o SSD e hoje liga em segundos. Recomendo demais.",
    },
    {
      nome: "Camila F.",
      tipo: "Cliente — Tablet",
      texto:
        "Fui super bem atendida pelo WhatsApp, me passaram o orçamento em minutos e o tablet ficou pronto no mesmo dia.",
    },
  ],
};