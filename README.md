# Dra. Juliana Laia — Site Institucional

Site institucional da Dra. Juliana Laia, cirurgiã-dentista no Barreiro, Belo Horizonte/MG.
Página única (SPA) focada em conversão para agendamento pelo WhatsApp.

## Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Lucide Icons (+ ícones customizados de dente e WhatsApp em `src/components/icons.tsx`)
- Fonte Manrope (Google Fonts)

## Como rodar

```bash
npm install
npm run dev        # desenvolvimento (http://localhost:5173)
npm run build      # build de produção em dist/
npm run preview    # visualiza o build (http://localhost:4173)
```

## Estrutura

```
public/
  favicon.svg
  images/            # fotografias do site (hero, sobre, tratamentos, consultório)
src/
  data/site.ts       # endereço, WhatsApp, tratamentos, navegação e helpers
  components/
    Header.tsx       # topbar + navegação fixa + menu mobile
    Hero.tsx         # seção principal
    About.tsx        # sobre a profissional
    Services.tsx     # tratamentos
    Marquee.tsx      # faixa animada
    WhyChooseUs.tsx  # diferenciais
    Cta.tsx          # chamada para agendamento
    Location.tsx     # endereço + Google Maps incorporado
    Contact.tsx      # formulário com validação → WhatsApp
    Footer.tsx       # rodapé + modal de política de privacidade
    FloatingWhatsApp.tsx
    Reveal.tsx       # animações de entrada ao rolar
    icons.tsx        # ToothIcon e WhatsAppIcon
  App.tsx
  index.css          # design tokens (cores, fontes, animações)
index.html           # SEO, Open Graph e dados estruturados (schema.org Dentist)
```

## Informações do consultório

- **Endereço:** Rua José Brandão, 315, Sala 403 — Edifício Centro Empresarial Geraldo Mansur,
  Barreiro, Belo Horizonte/MG — CEP 30640-020
- **WhatsApp:** (31) 97241-8790 · https://wa.me/5531972418790

## Paleta

Primária `#1D35E8` · Variação `#2440E6` · Azul claro `#7E94FF` · Lavanda `#DCE3FF` ·
Superfícies `#F4F6FA` / `#F8F9FC` · Texto `#1E2432` / `#6C7585` / `#8A94A6`
(tokens definidos em `@theme` no `src/index.css`).
