# Movibe Sports — Resumo do Projeto

## Visão Geral

**Movibe Sports** é um site de marketing institucional para uma empresa que leva atividades físicas, saúde e bem-estar para dentro de condomínios residenciais. O público-alvo é síndicos e moradores de condomínios.

---

## Estrutura de Arquivos

```
Projeto movibe/
├── index.html          — Página principal (landing page)
├── gallery.html        — Galeria de fotos
├── match_viewer.html   — Visualizador de partidas/eventos
├── template.png        — Design de referência pixel-a-pixel
├── logo_transparent.png — Logo principal (fundo transparente)
├── logo.webp           — Logo alternativo
├── css/
│   ├── styles.css      — Estilos globais (reset, variáveis, botões, header)
│   └── home.css        — Estilos específicos da home (seções + footer)
├── js/
│   ├── main.js         — Lógica global (header scroll, WhatsApp, nav mobile)
│   └── home.js         — Lógica da home (carousel, animações)
└── img/
    ├── splash_*.png    — Decorações de respingo de tinta (azul, rosa, verde, dourado)
    ├── crops/          — Imagens recortadas para cards
    └── imgi_*.webp     — Banco de fotos reais da Movibe (formato WebP)
```

---

## Stack Tecnológico

- **HTML5** puro, sem framework
- **CSS3** customizado com variáveis CSS (`--pink`, `--blue`, `--green`, `--orange`)
- **JavaScript** vanilla (sem jQuery ou bundler)
- **Fontes**: Poppins (Google Fonts) + Caveat (cursiva decorativa)
- **Lenis** (CDN) — smooth scroll
- **Sem build step** — abre direto no browser

---

## Identidade Visual

| Token | Cor | Uso |
|-------|-----|-----|
| `--pink` | `#e95e9b` | CTA primário, badges, destaques |
| `--blue` | `#5baedf` | Botões secundários, seção "Como Funciona" |
| `--green` | `#42d14a` | Badges, stat dots, ícone "condomínio" |
| `--orange` | `#d17a4c` | Badges de serviços |
| `--ink` | `#1e1e24` | Texto principal |
| `--body` | `#555562` | Texto de apoio |

**Fontes decorativas**: Caveat em itálico para palavras-chave como "conexão", "objetivos", "comunidades."

---

## Seções da Home (index.html)

| Seção | ID/âncora | Descrição |
|-------|-----------|-----------|
| Hero | — | Headline principal + imagem + prova social (avatares + estrelas) |
| Benefícios | — | 4 cards: Qualidade de vida, Praticidade, Profissionais, Comunidade |
| Aulas e Serviços | `#servicos` | Grid 6 cards: Coletivas, Personal, Kids, Lutas, Funcional, Bem-estar |
| Como Funciona | `#como-funciona` | 4 passos numerados com linha tracejada conectora |
| Movibe na Prática | `#condominios` | Carousel de galeria (4 grupos × 4 fotos) + card de depoimento flutuante |
| Estatísticas | `#depoimentos` | Ribbon com 4 números: 100+ condomínios, 15.000+ moradores, 300+ profissionais, 98% satisfação |
| Footer | `#blog` | CTA + Logo + Contato + barra de copyright |

---

## Footer (conforme template)

- **Fundo**: azul vivo `#1a8fc4`
- **Layout**: grade 3 colunas
  - **Esquerda**: Título CTA + descrição + botão rosa "Fale pelo WhatsApp"
  - **Centro**: Logo Movibe (branco, 90px)
  - **Direita**: Contato — telefone, e-mail, site (cada item com ícone em caixa arredondada)
- **Barra inferior**: copyright + link "Fale com a Movibe" (esquerda) | ícones sociais Instagram/Facebook/LinkedIn (direita)

---

## Comportamentos JavaScript

- **Header sticky**: muda altura e sombra ao rolar (classe `is-stuck`)
- **Menu mobile**: hamburger → nav dropdown (classe `is-open`)
- **Carousel**: troca de grupos de fotos com dots de paginação e autoplay
- **Animações de entrada**: `.mv-anim` com Intersection Observer
- **Logo animation**: `.mv-logo-anim` na marca do header
- **WhatsApp redirect**: todos os `[data-whatsapp]` abrem o número no WhatsApp Web

---

## Observações de Design

- Splashes de tinta decorativos posicionados absolutamente em cada seção para identidade visual dinâmica
- Fotos reais da empresa em formato WebP para performance
- Card de depoimento flutuante sobreposto à galeria na seção "Movibe na Prática"
- `body { opacity: 0 }` → `opacity: 1` evita FOUC (flash de conteúdo não estilizado)
