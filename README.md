# 🔧 Conserta Tech

Landing page moderna e responsiva para uma loja de conserto de celulares e computadores. Desenvolvida com foco em conversão, apresentando os serviços, diferenciais e depoimentos da loja, além de um canal direto de contato via WhatsApp.

## 🚀 Demo

🔗 [Acesse o projeto online](#) <!-- substitua pelo link do deploy (Vercel) -->

## 📸 Preview

<!-- Adicione um print ou GIF da landing page aqui -->
<!-- ![preview](public/preview.png) -->

## ✨ Funcionalidades

- **Hero section** com vídeo de fundo apresentando a loja
- **Seção de diferenciais** destacando os pontos fortes do negócio
- **Sobre a loja** com informações institucionais
- **Serviços** oferecidos (conserto de celulares, computadores, etc.)
- **Depoimentos** de clientes
- **CTA final** para conversão
- **Botão flutuante de WhatsApp** para contato rápido
- **Animações on-scroll** com AOS (Animate On Scroll)
- **Configuração centralizada** dos dados da loja (`site-config.ts`), facilitando manutenção e reuso

## 🛠️ Tecnologias

- [Next.js](https://nextjs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [AOS](https://michalsnik.github.io/aos/) — animações de scroll
- [ESLint](https://eslint.org/) + [Prettier](https://prettier.io/)

## 📁 Estrutura do projeto

```
src/
├── app/
│   ├── page.tsx          # Página inicial (composição das seções)
│   ├── layout.tsx        # Layout raiz
│   └── globals.css       # Estilos globais
├── components/
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── Diferenciais.tsx
│   ├── SobreLoja.tsx
│   ├── Servicos.tsx
│   ├── Depoimentos.tsx
│   ├── CTAFinal.tsx
│   ├── Footer.tsx
│   ├── WhatsAppButtonFloat.tsx
│   └── WhatsAppCTA.tsx
├── data/
│   └── site-config.ts    # Dados e textos da loja (fonte única de verdade)
└── lib/
    └── AosInit.tsx        # Inicialização das animações AOS
```

## ⚙️ Como rodar o projeto

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/conserta-tech.git

# Entre na pasta
cd conserta-tech

# Instale as dependências
npm install

# Rode em ambiente de desenvolvimento
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000) no navegador.

## 📝 Configuração

Todos os textos, contatos e dados da loja (nome, WhatsApp, serviços, depoimentos, etc.) ficam centralizados em `src/data/site-config.ts`. Para adaptar a landing page a outra loja, basta editar esse arquivo — sem precisar mexer nos componentes.

## 📄 Licença

Este projeto está sob a licença MIT. Sinta-se livre para usar como referência.

---

Desenvolvido por [Adriano](https://github.com/seu-usuario) 🚀