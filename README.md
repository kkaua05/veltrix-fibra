<img src=".github/assets/banner.png" alt="VELTRIX FIBRA: landing page de provedor de internet por fibra óptica, exibida em um navegador desktop e em um celular" width="100%" />

# VELTRIX FIBRA

**Landing page premium para um provedor de internet por fibra óptica fictício.** O projeto combina direção de arte original, motion design, acessibilidade auditada e testes automatizados em desktop e mobile.

[![CI](https://github.com/kkaua05/veltrix-fibra/actions/workflows/ci.yml/badge.svg)](https://github.com/kkaua05/veltrix-fibra/actions/workflows/ci.yml)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38BDF8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Motion](https://img.shields.io/badge/Motion-14-FFF312?logo=framer&logoColor=black)](https://motion.dev/)
[![Playwright](https://img.shields.io/badge/testes-77%20passando-2EAD33?logo=playwright&logoColor=white)](#-qualidade-e-testes)
[![Acessibilidade](https://img.shields.io/badge/axe%20WCAG%202.1%20AA-0%20viola%C3%A7%C3%B5es%20graves-7B2FF7)](#acessibilidade)
[![License](https://img.shields.io/badge/licen%C3%A7a-MIT-green)](./LICENSE)

> [!NOTE]
> **VELTRIX FIBRA é uma marca fictícia, criada para portfólio.** Planos, preços, depoimentos e contatos são demonstrativos. As logos de apps de terceiros aparecem apenas para ilustrar o uso da conexão e pertencem aos seus donos, sem qualquer parceria. As fotos de pessoas são ilustrativas e não representam clientes. A consulta de cobertura é simulada no navegador: nenhum dado é enviado ou armazenado, e nenhuma contratação ou pagamento acontece.

<details>
<summary><strong>English summary</strong></summary>

<br />

A premium landing page for a fictional fiber-optic internet provider, built with **React 19, TypeScript, Vite 8, Tailwind CSS 4 and Motion**. Highlights:

- A hero where one fiber plugs into a real router (photo cut out by AI) and splits into many uses, turning the brand slogan into the hero visual.
- An interactive streaming simulator: the apps people use orbit a fiber hub, and each plan shows how many 4K screens and how fast a download it handles.
- An honest, fully client-side coverage check with CEP (Brazilian ZIP code) validation, loading and result states.
- An accessible plan-selection dialog and a keyboard-navigable FAQ.
- A campaign-style closing CTA with two people cut out by an AI segmentation pipeline (mask fusion + foreground color decontamination).
- Built for phones, not just shrunk: 44×44px touch targets on touch screens, a hero illustration re-framed for narrow columns, the right keyboard and Enter flow in each field, and looping animations paused off screen.
- **77 Playwright tests** (E2E on desktop and mobile, axe accessibility audit, nine responsive breakpoints, touch-target checks, unit tests) running in CI.
- Measured **LCP ≈ 0.4 s on desktop and ≈ 2.1 s on a throttled mobile profile, with CLS ≈ 0**.

</details>

---

## Sumário

- [Destaques](#-destaques)
- [Demonstração visual](#-demonstração-visual)
- [Conceito e design system](#-conceito-e-design-system)
- [Funcionalidades](#-funcionalidades)
- [Stack](#-stack)
- [Arquitetura](#-arquitetura)
- [Desafios técnicos e soluções](#-desafios-técnicos-e-soluções)
- [Qualidade e testes](#-qualidade-e-testes)
- [Como executar](#-como-executar)
- [Estrutura de pastas](#-estrutura-de-pastas)
- [Próximos passos](#-próximos-passos)
- [Autor](#-autor)

---

## ✨ Destaques

| | |
| --- | --- |
| 🎨 **Direção de arte original** | No hero, um fio de luz chega a um roteador real (foto recortada com IA, com os LEDs acesos na cor da marca) e se divide em fibras SVG que levam a cada possibilidade. |
| ⚡ **Performance medida** | LCP **≈ 0,4 s** no desktop e **≈ 2,1 s** no mobile com 4G e CPU 4× mais lenta simulados. CLS ≈ 0. JS de animação carregado sob demanda. |
| ♿ **Acessibilidade auditada** | Zero violações graves no axe-core (WCAG 2.1 AA). Inclui focus trap, skip link, navegação por teclado e `prefers-reduced-motion`. |
| 📱 **Feito para o celular** | Alvos de toque de 44×44px em telas de toque, selos e legendas pequenos ampliados, ilustração do hero reenquadrada para a coluna estreita e `Enter` que avança do CEP ao número. Verificado de 320px à paisagem. |
| 📺 **Simulador interativo** | Os apps de streaming orbitam um hub de fibra. Ao escolher um plano, os pulsos de luz aceleram e as estimativas de uso se atualizam. |
| 📸 **Fotos recortadas com IA** | No CTA final, duas pessoas sem fundo ladeiam a mensagem. Os recortes vêm de um pipeline que combina modelos de segmentação e remove o vazamento de cor nos cabelos. |
| 🧪 **77 testes automatizados** | E2E em desktop e mobile, auditoria de acessibilidade, 9 breakpoints sem scroll horizontal, alvos de toque e testes unitários, todos rodando na CI. |
| 🧱 **Arquitetura limpa** | Conteúdo separado da apresentação, design tokens centralizados, hooks reutilizáveis e componentes pequenos com tipagem estrita. |
| 🤝 **Honestidade de produto** | Toda simulação é rotulada como tal. Nenhum dado pessoal é enviado ou armazenado, e os contatos usam o domínio reservado `.example`. |

---

## 🖼 Demonstração visual

### Animação de entrada do hero

<p align="center">
  <img src=".github/assets/hero.gif" alt="Animação do hero: o fio de fibra se desenha até um roteador real e se divide em fios que levam a streaming, jogos, home office, videochamadas e casa conectada" width="100%" />
</p>
<p align="center"><sub>Sequência única e orquestrada: o roteador sobe até a posição, o fio de luz se conecta por baixo, as fibras saem por trás do aparelho e os pulsos de luz começam a percorrer o caminho.</sub></p>

### Planos

<img src=".github/assets/section-plans.png" alt="Seção de planos com três cards: Start 300 Mega, Pro 600 Mega em destaque e Ultra 900 Mega" width="100%" />
<p align="center"><sub>Trio de cards com hierarquia clara. A barra de velocidade compara cada plano com o mais rápido.</sub></p>

### Benefícios

<img src=".github/assets/section-benefits.png" alt="Seção de benefícios em layout bento com quatro cards e artes decorativas" width="100%" />
<p align="center"><sub>Layout bento, diferente do trio de planos para evitar monotonia. Cada card tem uma arte que reage ao hover.</sub></p>

### Apps e simulador de streaming

<img src=".github/assets/section-streaming.png" alt="Painel com oito apps de streaming e música orbitando um hub de fibra com a velocidade do plano, ao lado de um simulador com telas em 4K e tempos de download" width="100%" />
<p align="center"><sub>Uma fibra chega ao hub e se ramifica até cada app. Ao trocar o plano, os pulsos de luz mudam de velocidade e as estimativas se atualizam com animação.</sub></p>

### Tecnologia

<img src=".github/assets/section-technology.png" alt="Ilustração de um cabo de fibra óptica com as camadas expostas: capa, revestimento, casca de vidro e núcleo iluminado" width="100%" />
<p align="center"><sub>Um cabo de fibra "descascado" mostra as camadas reais, da capa protetora até o núcleo por onde a luz viaja.</sub></p>

### Consulta de cobertura

<img src=".github/assets/section-coverage.png" alt="Formulário de cobertura exibindo o resultado positivo simulado para o plano Pro escolhido" width="100%" />
<p align="center"><sub>O plano escolhido acompanha o visitante até a consulta. O resultado é sempre identificado como simulado.</sub></p>

### Estados interativos

<table>
  <tr>
    <td width="50%"><img src=".github/assets/state-plan-modal.png" alt="Modal de resumo do plano Pro com aviso de projeto demonstrativo" /></td>
    <td width="50%"><img src=".github/assets/state-coverage-validation.png" alt="Formulário de cobertura com mensagens de erro nos campos CEP e número" /></td>
  </tr>
  <tr>
    <td align="center"><sub><strong>Resumo do plano.</strong> Dialog acessível com focus trap, fechamento com Esc e restauração de foco.</sub></td>
    <td align="center"><sub><strong>Validação.</strong> Mensagens claras, associadas aos campos e anunciadas por leitores de tela.</sub></td>
  </tr>
</table>

### Depoimentos e FAQ

<table>
  <tr>
    <td width="50%"><img src=".github/assets/section-testimonials.png" alt="Seção de depoimentos fictícios com um destaque e dois cards secundários" /></td>
    <td width="50%"><img src=".github/assets/section-faq.png" alt="Seção de perguntas frequentes com accordion" /></td>
  </tr>
</table>

### CTA final

<img src=".github/assets/section-cta.png" alt="CTA final em azul com a mensagem centralizada, um homem trabalhando no notebook à esquerda e uma mulher ouvindo música à direita, com chips flutuantes" width="100%" />
<p align="center"><sub>Composição de campanha: a mensagem segue centralizada e as pessoas, recortadas sem fundo, se apoiam na borda da seção. No celular e no tablet, as duas ficam lado a lado no mesmo chão, abaixo dos botões.</sub></p>

### Experiência mobile

<img src=".github/assets/mobile.png" alt="Quatro telas mobile: hero, menu aberto, planos e resultado da consulta de cobertura" width="100%" />
<p align="center"><sub>A versão mobile não é a desktop encolhida: tem menu em tela cheia, CTAs em largura total, cards empilhados, ilustração do hero reenquadrada para a coluna estreita e alvos de toque de 44px.</sub></p>

---

## 🎨 Conceito e design system

O slogan *"Uma conexão. Infinitas possibilidades."* virou o motivo visual da página: **uma única fibra que se divide**. Ele aparece no hero, na seção de tecnologia, no CTA final (fios convergindo) e nos detalhes dos cards.

<img src=".github/assets/design-system.png" alt="Paleta de cores da marca e tipografia Sora e Manrope" width="100%" />

| Decisão | Motivo |
| --- | --- |
| **Azul dominante, limão só onde importa** | O verde-limão marca CTAs, luz e destaques. Ele nunca é usado como texto sobre fundo claro, onde o contraste seria de apenas 1,2:1. |
| **Sora + Manrope** | Sora (geométrica e larga, com tracking negativo) dá personalidade aos títulos. Manrope garante leitura confortável no texto. Ambas são *self-hosted*, sem requisição a terceiros. |
| **Raio por hierarquia** | Controles em pílula, cards com 24px e painéis com 32px. Assim a forma comunica o nível do elemento. |
| **Ritmo claro/escuro** | As seções alternam azul profundo, preto e tons claros, e cada grupo de cards tem uma composição própria. |
| **Motion com propósito** | Há uma única sequência orquestrada no hero. Nas demais seções, revelações discretas e microinterações que respondem à ação do usuário. |

Os tokens (cores, raios, sombras, curvas de easing e keyframes) ficam centralizados no `@theme` do Tailwind 4, em [`src/styles/index.css`](src/styles/index.css).

---

## 🚀 Funcionalidades

- **Navegação:** o header nasce transparente sobre o hero e ganha fundo com blur ao rolar. Ele indica a seção ativa e oferece um menu mobile com focus trap, `Esc` e bloqueio de scroll.
- **Mobile e toque:**
  - alvos de toque de no mínimo 44×44px (recomendação da Apple e do Google) via variante `pointer-coarse:`, sem inflar a interface para quem usa mouse; links dentro de texto ganham área extra com um `::after` invisível;
  - no celular, a ilustração do hero cresce até roteador e ícones ocuparem a coluna e é centralizada pelo conteúdo, não pela caixa;
  - feedback de toque próprio no lugar do retângulo cinza do navegador, `overscroll-behavior: contain` no menu e no modal, e espaço no fim do rodapé para o botão "voltar ao topo" não cobrir o selo do estúdio;
  - as animações em loop (pulsos de fibra, anéis, LEDs) pausam quando a seção sai da tela, poupando bateria.
- **Apps e simulador de streaming:**
  - oito apps em órbita ao redor de um hub de fibra, com tooltip de nome e categoria e logos em WebP com *lazy loading*;
  - seletor Start/Pro/Ultra com radios nativos (setas do teclado funcionam sem código extra);
  - estimativas calculadas por funções puras: telas em 4K simultâneas e tempos para baixar um filme e um jogo;
  - mudanças anunciadas a leitores de tela e botão de escolha sincronizado com o plano escolhido nos cards.
- **Seleção de plano:** escolher um plano abre um resumo em dialog acessível. A escolha fica em memória e é levada à consulta de cobertura, onde pode ser trocada.
- **Consulta de cobertura simulada:**
  - máscara `00000-000` e validação de CEP, com rejeição de sequências como `00000-000`;
  - número obrigatório ou a opção "Endereço sem número";
  - `Enter` (ou a tecla "próximo" do teclado do celular, via `enterkeyhint`) num CEP válido avança para o número em vez de enviar o formulário pela metade;
  - estado de carregamento, resultado positivo ou de indisponibilidade e nova consulta;
  - resultado determinístico pelo CEP, com a consulta cancelada via `AbortController` se o componente desmontar.
- **FAQ em accordion:** um item aberto por vez, setas, `Home` e `End` no teclado, e conteúdo que permanece no DOM (bom para SEO) sem entrar na ordem de foco quando fechado.
- **CTA final com pessoas:** duas fotos com fundo removido, chips de vidro (um com equalizador animado) e entrada subindo da borda. Uma única estrutura de DOM vira camada absoluta a partir de `xl`. Abaixo disso, é um flex em fluxo em que cada pessoa ocupa uma fração da largura e a altura segue a proporção da foto: mesmo chão, cabeças na mesma altura e nenhuma altura fixa. As fotos são decorativas (`alt=""`) e não bloqueiam os cliques.
- **Crédito do estúdio:** o rodapé termina com o selo "Design e desenvolvimento" da ZYNK, que leva ao Instagram em nova aba (`noopener noreferrer`). O texto visível faz parte do nome acessível, e o destino e a nova aba são anunciados aos leitores de tela.
- **Voltar ao topo:** um anel mostra o progresso de leitura, atualizado direto no DOM, sem re-render.
- **Redes sociais demonstrativas:** exibem um aviso honesto em vez de levar a perfis inexistentes.
- **SEO:** HTML semântico, hierarquia de headings, meta description, Open Graph e Twitter Card com imagem 1200×630, além de favicon SVG e apple-touch-icon.

---

## 🧰 Stack

| Camada | Tecnologia | Por quê |
| --- | --- | --- |
| UI | **React 19** | Componentes, contexto e o padrão `<Context value>` do React 19 |
| Linguagem | **TypeScript 7** | Tipagem estrita, sem `any` (regra garantida pelo lint) |
| Build | **Vite 8** (Rolldown) | Build rápido e code splitting do chunk de animação |
| Estilo | **Tailwind CSS 4** | Design tokens via `@theme`, sem arquivo de configuração JS |
| Animação | **Motion 14** | `LazyMotion` com features carregadas sob demanda e `MotionConfig reducedMotion="user"` |
| Ícones | **Lucide React** | Ícones consistentes e *tree-shakeable* |
| Lint | **oxlint** | Regras de React, hooks, TypeScript e `jsx-a11y` |
| Testes | **Playwright + axe-core** | E2E em desktop e mobile, auditoria WCAG e testes unitários no mesmo runner |
| CI | **GitHub Actions** | Lint, typecheck, build e a suíte completa a cada push e pull request |

---

## 🏗 Arquitetura

### Composição da aplicação

```mermaid
flowchart TD
    main["main.tsx"] --> App
    App --> MC["MotionConfig<br/>reducedMotion = user"]
    MC --> LM["LazyMotion<br/>features sob demanda"]
    LM --> TP["ToastProvider"]
    TP --> PSP["PlanSelectionProvider"]
    PSP --> Header
    PSP --> Main["main#conteudo"]
    PSP --> Footer
    PSP --> PlanModal
    PSP --> BackToTop
    Main --> Hero & Highlights & Plans & Benefits & Technology & Coverage & Testimonials & FAQ & FinalCTA
    Benefits --> Showcase["StreamingShowcase<br/>AppOrbit + PlanSimulator"]
    FinalCTA --> Stage["PeopleStage<br/>recortes + chips"]
    Data[("src/data<br/>conteúdo tipado")] -.-> Plans & Benefits & Showcase & Technology & Testimonials & FAQ
```

- **Conteúdo separado da apresentação:** planos, apps, FAQ, depoimentos, benefícios e camadas do cabo ficam em `src/data`, tipados em `src/types`. Mudar um texto ou preço não exige tocar em componentes.
- **Regras de negócio puras e testadas:** as estimativas do simulador (`src/utils/streaming.ts`) e a validação de CEP são funções sem dependência de React, cobertas por testes unitários.
- **Uma ação, um componente:** o botão "Escolher plano" (`ChoosePlanButton`) é o mesmo nos cards e no simulador, então o rótulo, o nome acessível e o comportamento nunca divergem.
- **Estado mínimo e local:** apenas a seleção de plano é global (contexto). O formulário de cobertura mantém seu próprio estado, e a simulação vive em um hook (`useCoverageCheck`).
- **Hooks reutilizáveis:** `useScrolled` e `useActiveSection` só re-renderizam quando o valor muda, com scroll em `requestAnimationFrame`. Completam o conjunto `useFocusTrap`, `useLockBodyScroll` e `useCoverageCheck`.

### Fluxo: do plano à consulta de cobertura

```mermaid
sequenceDiagram
    actor V as Visitante
    participant Card as PlanCard
    participant Ctx as PlanSelectionContext
    participant Modal as PlanModal
    participant Form as CoverageForm
    participant Sim as simulateCoverageCheck

    V->>Card: clica em "Escolher Pro"
    Card->>Ctx: choosePlan("pro")
    Ctx-->>Modal: abre o resumo (dialog com focus trap)
    V->>Modal: "Verificar cobertura"
    Modal->>Ctx: goToCoverage()
    Ctx-->>Form: rola até #cobertura e foca o campo CEP
    V->>Form: informa CEP e número
    Form->>Form: valida máscara, 8 dígitos e número
    Form->>Sim: consulta simulada (cancelável via AbortController)
    Sim-->>Form: resultado determinístico pelo CEP
    Form-->>V: resultado rotulado como simulado, com foco no título
```

---

## 🧠 Desafios técnicos e soluções

Problemas reais encontrados pelos testes e pela auditoria visual, e como foram resolvidos.

<details>
<summary><strong>1. O menu mobile abria com altura zero</strong></summary>

<br />

- **Problema:** em telas pequenas, o menu abria invisível. O teste E2E falhou com `hidden`.
- **Causa:** o `backdrop-filter` aplicado ao `<header>` cria um *containing block* para descendentes `position: fixed`. O painel do menu (`top: 72px; bottom: 0`) passou a ser calculado em relação ao header de 72px de altura, e não à viewport.
- **Solução:** o blur saiu do `<header>` e foi para uma camada de fundo própria (`absolute inset-0 -z-10`). Assim o menu volta a se posicionar pela viewport.

</details>

<details>
<summary><strong>2. O LCP no mobile estava em 3,7 s</strong></summary>

<br />

- **Problema:** o título do hero, que é o elemento LCP, só era contabilizado no fim da animação de entrada.
- **Causa:** o título começava com `opacity: 0`, e o navegador só registra o LCP quando o elemento fica visível, o que acontecia apenas ao fim da animação.
- **Solução:** o título passou a animar somente `transform` e é visível desde a primeira pintura. A orquestração continua nos demais elementos.
- **Resultado (medido na época da correção):** LCP de **3,7 s → 2,0 s** no mobile com throttling e de **1,5 s → 0,3 s** no desktop.

</details>

<details>
<summary><strong>3. Bundle de JavaScript de 130 kB (gzip)</strong></summary>

<br />

- **Solução:** as features do Motion passaram a ser carregadas de forma assíncrona (`LazyMotion features={() => import(...)}`). O anel de progresso do "voltar ao topo" trocou `useScroll` por um listener leve que escreve direto no DOM.
- **Resultado:** o JS principal caiu para **111 kB gzip**, e os 19 kB de animação viraram um chunk separado, carregado em paralelo.

</details>

<details>
<summary><strong>4. Overflow horizontal de 24px a 320px</strong></summary>

<br />

- **Causa:** uma coluna de grid sem tamanho definido (`auto`) cresce até a largura mínima do conteúdo, e o botão "Consultar disponibilidade" usava `white-space: nowrap`.
- **Solução:** colunas com `minmax(0, 1fr)` e botões com `min-height`, que podem quebrar linha quando ocupam a largura total. Agora um teste verifica a ausência de scroll horizontal em 9 larguras, de 320px a 1920px.

</details>

<details>
<summary><strong>5. Nome acessível diferente do texto visível (WCAG 2.5.3)</strong></summary>

<br />

- **Problema:** o axe acusou `label-content-name-mismatch` nos botões de plano (`aria-label="Escolher plano Start"` com o texto visível "Escolher Start") e no logo (os spans "VELTRIX" e "FIBRA" eram lidos como "VELTRIXFIBRA").
- **Solução:** o texto visível agora é sempre parte do nome acessível. O contexto extra vem de um `<span class="sr-only">`, e o logo ganhou um espaço real entre as palavras.

</details>

<details>
<summary><strong>6. Classes conflitantes sem tailwind-merge</strong></summary>

<br />

- **Problema:** um `hidden lg:inline-flex` passado via `className` não escondia o botão, porque o `inline-flex` da base do componente tinha a mesma especificidade e vencia o `hidden`.
- **Solução:** a visibilidade responsiva passou a ser controlada por um wrapper. Isso evitou adicionar uma dependência só para resolver precedência de classes.

</details>

<details>
<summary><strong>7. Logos dos apps: de 163 KB para 34 KB e fora do bundle</strong></summary>

<br />

- **Problema:** as oito logos originais (JPEG de até 736px) somavam 163 KB. Depois de convertidas, as três menores que 4 KB passaram a ser embutidas em base64 no JS principal pelo Vite, o que aumentava o bundle em ~10 kB gzip por imagens que estão abaixo da dobra.
- **Solução:** recorte quadrado e conversão para WebP de 192px (nítido em telas retina para exibição de até 80px), totalizando 34 KB (−79%). O sufixo `?no-inline` nos imports garante arquivos separados com hash, carregados com `loading="lazy"`.
- **Resultado:** o recurso inteiro custa **+3 kB gzip** no JS.

</details>

<details>
<summary><strong>8. Conteúdo que ficava invisível depois de um salto na página</strong></summary>

<br />

- **Problema:** com saltos sintéticos de 400px a cada 60ms, alguns títulos com animação de entrada continuavam com `opacity: 0`. Os testes não acusavam, porque o Playwright considera visível um elemento transparente. Na prática, isso podia reduzir a cobertura da auditoria de acessibilidade.
- **Causa:** a revelação usa IntersectionObserver com `once`. Um elemento pulado por inteiro nunca cruza a viewport e não recebe callback. Não era só um artefato de teste: tecla `End`, *fling* rápido no celular ou recarregar a página no meio podiam deixar seções vazias para trás.
- **Solução:** `revealViewport()` centraliza as opções de revelação com uma margem superior enorme no `rootMargin` (`100000px 0px -8% 0px`). Tudo o que já está acima da tela conta como visto, e a borda inferior continua disparando a animação no momento certo.
- **Garantia:** um teste salta direto ao fim da página e exige zero conteúdo invisível. Ele falha com a margem antiga e passa com a correção.

</details>

<details>
<summary><strong>9. Remover o fundo das fotos sem perder cabelo, tênis, puff e antenas</strong></summary>

<br />

- **Problema:** um recorte por cor era inviável. O tênis e a camiseta brancos do homem desapareceriam com o fundo branco, e o suéter roxo da mulher se confunde com o fundo roxo.
- **Comparação:** três modelos de segmentação ([rembg](https://github.com/danielgatis/rembg)) foram avaliados sobre o azul da marca. Para a mulher, o BiRefNet preservou os cachos e o celular, enquanto o ISNet deixou halo roxo e o U²-Net cortou o celular. Para o homem, nenhum serviu sozinho: o BiRefNet apagava metade do puff, e o ISNet mantinha o puff, mas criava um "fantasma" perto do tênis.
- **Solução:** fusão de máscaras. O BiRefNet cuida da pessoa e do cabelo, e do ISNet entra apenas a área sólida (opacidade ≥ 0,85) mais 3px de borda, o que elimina o fantasma. Em seguida, a estimativa de cor do primeiro plano (`pymatting`) remove o branco e o roxo do fundo dos fios semitransparentes.
- **Roteador do hero:** o BiRefNet manteve as quatro antenas finas e as aberturas de ventilação, enquanto o ISNet deixou halo cinza. Na foto recortada, a posição da porta e dos LEDs foi medida em pixels e convertida em frações da imagem. Assim as fibras SVG saem de trás do aparelho e os LEDs acendem exatamente sobre os da foto, em qualquer largura.
- **Resultado:** WebP com transparência, de 35 kB e 59 kB para as pessoas e 25 kB para o roteador.

</details>

<details>
<summary><strong>10. A faixa azul de 12px sob as pessoas: <code>overflow: hidden</code> ainda rola</strong></summary>

<br />

- **Sintoma:** no celular, depois de rolar até o CTA, surgia uma faixa azul entre as pessoas e o rodapé. A barra da calça da mulher flutuava e o tênis do homem não tocava o chão.
- **Diagnóstico:** a medição mostrou que o `Container` subia 12px dentro da seção, enquanto a seção ficava parada e sem padding. Elemento com `overflow: hidden` recorta, mas **continua sendo um container de rolagem programática**. A sombra sob o puff passava 12px da borda, e `scrollIntoView` (navegação por âncora, foco via teclado) rolava a seção internamente.
- **Solução:** um utilitário `overflow-clip-safe` usa `overflow: clip`, que recorta sem criar container de rolagem, com `overflow: hidden` como fallback para navegadores sem suporte. Ele substituiu os 17 usos de `overflow-hidden`. Uma varredura da página confirmou zero elementos com esse risco, e havia o mesmo problema latente nas seções de Tecnologia (144px) e Benefícios.
- **Garantia:** dois testes de regressão foram validados reintroduzindo o bug. Ambos falham com `overflow-hidden` ("Recebido: 12px") e passam com a correção.

</details>

<details>
<summary><strong>11. Perguntas fechadas do FAQ ocupando espaço: o efeito colateral do <code>overflow: clip</code></strong></summary>

<br />

- **Sintoma:** depois da troca descrita no item 10, cada pergunta fechada do FAQ deixava um vão em branco (de 106px a 247px, conforme a tela). O texto estava oculto com `visibility: hidden`, por isso os testes de visibilidade não perceberam.
- **Causa:** o accordion anima `grid-template-rows` de `0fr` para `1fr`. Um item de grid tem altura mínima automática igual ao conteúdo, a menos que seja container de rolagem. O `overflow: hidden` criava esse container e zerava o mínimo por tabela. O `overflow: clip`, de propósito, não cria, e a linha `0fr` deixou de colapsar.
- **Solução:** `min-h-0` explícito no wrapper do painel. Uma comparação da altura de todas as seções com a versão anterior confirmou que só o FAQ tinha sido afetado.
- **Garantia:** o teste do FAQ passou a medir a altura dos cinco painéis fechados (no máximo 1px).

</details>

<details>
<summary><strong>12. A ilustração do hero parecia empurrada para a esquerda no celular</strong></summary>

<br />

- **Problema:** abaixo de 640px os rótulos das fibras ficam ocultos, então o desenho termina nos ícones, a 73% da caixa. O último quarto ficava vazio, e o roteador tinha só 243px de largura num iPhone de 393px.
- **Solução:** a caixa cresce até roteador e ícones ocuparem exatamente a coluna (com limite de 36rem) e é centralizada pelo conteúdo, não pelas bordas: `width: min((100% - 2rem) / razão, 36rem)` e `margin-left: (100% - razão × largura - 2rem) / 2`. A razão (`STRAND_END_X / VIEW_W`) vem do TypeScript por variável CSS. Como largura e margem em porcentagem se resolvem contra a mesma coluna, a conta vale em qualquer celular.
- **Resultado:** roteador de 302px no iPhone 16 (+24%) e margens simétricas de 16px de 320px a 479px, verificadas por teste. O `sizes` da foto acompanha a nova largura.

</details>

---

## ✅ Qualidade e testes

| Verificação | Ferramenta | Resultado |
| --- | --- | --- |
| Tipagem | `tsc -b` | ✅ sem erros |
| Lint (React, hooks, TS, a11y) | oxlint | ✅ 0 avisos |
| Testes por rodada | Playwright | ✅ **77 passando** (11 unitários, 37 desktop, 29 mobile) |
| Acessibilidade | axe-core (WCAG 2.1 A/AA) | ✅ 0 violações graves ou críticas |
| Responsividade | Playwright | ✅ sem scroll horizontal em 320, 375, 390, 430, 768, 1024, 1280, 1440 e 1920px |
| Alvos de toque | Playwright (mobile) | ✅ todos com pelo menos 44×44px |
| Console | Playwright | ✅ sem erros |

**O que os testes E2E cobrem:**
- **Navegação:** menu desktop com seção ativa, menu mobile (abrir, `Esc`, navegar, foco), header sólido ao rolar e voltar ao topo com foco restaurado.
- **Planos:** seleção, resumo em dialog, focus trap, `Esc` com restauração de foco e passagem do plano para a consulta.
- **Cobertura:** campos obrigatórios, formato do CEP, máscara, `Enter` que avança do CEP ao número, carregamento, resultado positivo, indisponibilidade, "sem número" e nova consulta.
- **FAQ:** um item aberto por vez, setas, `Home`, `End`, `Enter` e painéis fechados sem ocupar espaço.
- **Hero:** a foto do roteador carrega com prioridade, é decorativa, nunca começa transparente e cabe na tela. No celular, a ilustração ocupa a coluna e fica centralizada.
- **Mobile e toque:** todo alvo de toque com pelo menos 44×44px e o botão "voltar ao topo" sem cobrir nenhum controle no fim da página.
- **CTA final:** os botões funcionam mesmo onde os recortes se sobrepõem à coluna de texto, as fotos carregam, são decorativas e ficam apoiadas no fim da seção mesmo depois de um `scrollIntoView`.
- **Recortes seguros:** nenhum elemento que recorta decoração pode virar container de rolagem.
- **Crédito do estúdio:** link externo único, seguro (`window.opener` nulo) e com nome acessível completo.
- **Simulador:** os 8 apps, as estimativas de cada plano, as setas do teclado nos radios e a sincronização com o plano escolhido nos cards.
- **Integridade:** links internos apontando para âncoras existentes, carregamento real de todas as imagens (inclusive as *lazy*), conteúdo animado visível após a rolagem e após um salto direto ao fim da página, favicon, Open Graph, `prefers-reduced-motion` e skip link.

### Acessibilidade

- O link "Pular para o conteúdo" é o primeiro item focável. O foco é visível em todo o site e muda de cor conforme o fundo (limão no escuro, azul no claro).
- Formulários têm `label` real, `aria-invalid` e erros ligados via `aria-describedby`. O foco vai para o primeiro campo inválido.
- O modal tem focus trap, `Esc`, restauração de foco e bloqueio de scroll que compensa a largura da barra de rolagem, evitando *layout shift*.
- `prefers-reduced-motion` remove as animações decorativas (pulsos, anéis e flutuação) e transforma as entradas em fade simples.

### Performance

Medido no build de produção com Playwright (`PerformanceObserver`), no Microsoft Edge (média de duas medições):

| Métrica | Desktop | Mobile (4G simulado + CPU 4×) |
| --- | --- | --- |
| LCP | **≈ 0,4 s** | **≈ 2,1 s** |
| CLS | 0,0002 | 0,011 |
| JS principal (gzip) | 115 kB | 115 kB |
| JS de animação (gzip, sob demanda) | 19 kB | 19 kB |
| Foto do roteador (WebP com transparência, `srcset`) | 25 kB | 25 kB |
| Logos dos apps (8 × WebP, *lazy*) | 34 kB | 34 kB |
| Fotos do CTA (2 × WebP com transparência, *lazy*) | 94 kB | 94 kB |

As fontes usam *subsetting* via `unicode-range` (o navegador baixa apenas o subconjunto latino). As ilustrações são SVG inline. A única imagem rasterizada na primeira dobra é a foto do roteador: `srcset` com versões de 346px e 693px, `fetchpriority="high"` e animação só de `transform`, porque ela é o elemento LCP no desktop e um fade de opacidade atrasaria a métrica (medido: 1,6 s com fade, 0,37 s sem). As demais (logos dos apps e fotos do CTA) ficam abaixo da dobra, com *lazy loading* e dimensões declaradas para não causar *layout shift*. As animações em loop pausam quando a seção sai da tela (`animation-play-state`), e no celular só as do hero rodam na primeira dobra.

---

## 💻 Como executar

### Pré-requisitos

- **Node.js 22.18 ou superior** (recomendado: a LTS 24, definida no [`.nvmrc`](.nvmrc))
- npm 10 ou superior

### Instalação

```bash
git clone https://github.com/kkaua05/veltrix-fibra.git
cd veltrix-fibra
npm install
npm run dev          # http://localhost:5173
```

### Scripts

| Script | Descrição |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento com HMR |
| `npm run build` | Typecheck e build de produção em `dist/` |
| `npm run preview` | Serve o build de produção localmente |
| `npm run typecheck` | Verificação de tipos (TypeScript) |
| `npm run lint` | oxlint (React, hooks, TypeScript e acessibilidade) |
| `npm run check` | Lint e typecheck em sequência |
| `npm run test:unit` | Somente os testes unitários |
| `npm run test:e2e` | Suíte completa: unitários, desktop e mobile (faz o build e sobe o preview sozinho) |
| `npm run assets` | Regenera a imagem Open Graph e o apple-touch-icon |
| `npm run docs:screenshots` | Regenera as imagens deste README a partir do build real |

### Navegador dos testes

Localmente, os testes usam o **Microsoft Edge instalado**, sem download de navegadores. Para usar outro:

```bash
PW_CHANNEL=chrome npm run test:e2e

# ou o Chromium do próprio Playwright (é o que a CI usa):
npx playwright install chromium
PW_CHANNEL=chromium npm run test:e2e
```

---

## 📁 Estrutura de pastas

```
veltrix-fibra/
├── .github/
│   ├── assets/              # Imagens e GIF deste README (capturados do build real)
│   └── workflows/ci.yml     # Lint, typecheck, build e testes
├── e2e/
│   ├── landing.spec.ts      # E2E, acessibilidade e responsividade
│   ├── streaming.unit.spec.ts
│   └── validators.unit.spec.ts
├── public/                  # favicon, og-image, apple-touch-icon
├── scripts/
│   ├── capture-screenshots.ts
│   ├── generate-social-assets.ts
│   └── shared.ts
└── src/
    ├── assets/
    │   ├── apps/            # Logos dos apps em WebP otimizado
    │   ├── brand/           # Logo da ZYNK (selo de design e desenvolvimento)
    │   ├── router/          # Foto do roteador recortada (346px e 693px)
    │   └── people/          # Fotos do CTA, recortadas com transparência
    ├── components/
    │   ├── layout/          # Header, MobileMenu, Footer, StudioCredit, Container, BackToTop
    │   ├── sections/        # Hero, Highlights, Plans, Benefits, Technology, Coverage, Testimonials, FAQ, FinalCTA
    │   ├── ui/              # Button, Badge, Modal, Accordion, TextField, SectionHeading, Reveal, Logo…
    │   ├── hero/            # HeroVisual: roteador, fibras SVG e destinos
    │   ├── plans/           # PlanCard, PlanModal
    │   ├── benefits/        # BenefitArt: artes que reagem ao hover
    │   ├── streaming/       # StreamingShowcase, AppOrbit, PlanSimulator
    │   ├── technology/      # FiberCable: ilustração do cabo
    │   ├── coverage/        # CoverageCard, CoverageForm, CoverageResultView
    │   └── cta/             # PeopleStage: pessoas, chips e brilho do CTA final
    ├── context/             # Seleção de plano e toasts
    ├── data/                # Conteúdo tipado (planos, apps, FAQ, depoimentos…)
    ├── hooks/               # useScrolled, useActiveSection, useFocusTrap, useLockBodyScroll, useCoverageCheck, usePauseOffscreenAnimations
    ├── styles/index.css     # Design tokens (Tailwind 4 @theme) e base
    ├── types/               # Tipos compartilhados
    └── utils/               # Validadores, preços, estimativas de streaming, simulação de cobertura, revelação, DOM
```

---

## 🗺 Próximos passos

- [ ] Deploy com demo ao vivo e URLs absolutas no Open Graph
- [ ] Testes de regressão visual com `toHaveScreenshot()`
- [ ] Orçamento de performance automatizado na CI (Lighthouse CI)
- [ ] Versão em inglês (i18n)

---

## 👤 Autor

**Kauã Ferreira**, desenvolvedor Full Stack (React, Next.js, Node.js e TypeScript).

[![GitHub](https://img.shields.io/badge/GitHub-kkaua05-181717?logo=github&logoColor=white)](https://github.com/kkaua05)
[![Instagram](https://img.shields.io/badge/Instagram-@zynk.solutions-E4405F?logo=instagram&logoColor=white)](https://www.instagram.com/zynk.solutions/)

Design e desenvolvimento por **[ZYNK Soluções Digitais](https://www.instagram.com/zynk.solutions/)**.

---

## 📄 Licença

Distribuído sob a licença MIT. Veja [LICENSE](./LICENSE).

<sub>VELTRIX FIBRA é uma marca fictícia. Nenhuma informação deste projeto corresponde a uma empresa, oferta ou pessoa real. Netflix, Disney+, HBO Max, Prime Video, Globoplay, Paramount+, Spotify e Deezer são marcas de seus respectivos proprietários e aparecem apenas como ilustração.</sub>
