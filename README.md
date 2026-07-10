# Atividade 4 — Anime.js v4 + React

Projeto refeito em React (Vite) aplicando o feedback do professor:

> Refatorar o projeto para a versão 4 discutida em aula.
> Aplicar as funções motionPath e morphTo com o objeto SVG da API da animejs V4.

## Como rodar

```bash
npm install
npm run dev      # ambiente de desenvolvimento
npm run build    # build de produção (testado, gera dist/ sem erros)
```

## O que mudou em relação à versão original (HTML/CSS/JS puro)

### 1. Estrutura
Cada uma das 4 animações virou um componente React isolado, com sua própria
`useEffect` + `createScope` (padrão oficial do animejs v4 para React —
`animejs/documentation/getting-started/using-with-react`). O `createScope`
escopa os seletores CSS (`.css-box`, `.morph-path`, etc.) ao elemento raiz do
componente e faz o cleanup automático (`scope.revert()`) quando o componente
desmonta — importante no React 19 + StrictMode, que monta/desmonta os efeitos
duas vezes em desenvolvimento.

```
src/components/
  CssAnimation.jsx          # Animação 1: CSS + ease-functions
  SvgIconAnimation.jsx      # Animação 2: SVG (timeline)
  MotionPathAnimation.jsx   # Animação 3: Motion Path
  MorphAnimation.jsx        # Animação 4: Morph
```

### 2. O ponto principal do feedback: motionPath e morphTo

O script original **já citava** `anime.motionPath()` e `anime.morphTo()`, mas
usava a assinatura errada (mistura de API v3 com nomes de v4). No animejs v4
essas funções não ficam soltas em `anime.*`: elas vivem no módulo `svg` e
trabalham em cima de elementos SVG reais.

**Motion Path — antes (misturava v3/v4, quebrado):**
```js
const motion = anime.motionPath(pathEl); // { x, y, angle } <- isso é a v3
anime.animate('#pathMover', {
  translateX: motion.x,
  translateY: motion.y,
  rotate: motion.angle,
  ...
});
```

**Motion Path — agora (`src/components/MotionPathAnimation.jsx`):**
```js
import { animate, svg } from 'animejs';

animate('.path-mover', {
  ...svg.createMotionPath('.motion-path'), // { translateX, translateY, rotate }
  ease: 'inOutSine',
  duration: 4000,
  loop: true,
});
```
`svg.createMotionPath(path)` lê o `<path>` SVG e devolve as três propriedades
já prontas para o `animate()` — é por isso que se usa o spread (`...`).

**Morph — antes (não existe morphTo com 3 strings soltas):**
```js
anime.animate('#morphPath', {
  d: anime.morphTo(shapeB, shapeC, shapeA), // shapes como string, sem alvo real
  ...
});
```

**Morph — agora (`src/components/MorphAnimation.jsx`):**
```js
import { svg, createTimeline } from 'animejs';

createTimeline({ loop: true, alternate: true })
  .add('.morph-path', { d: svg.morphTo('.morph-target-b'), duration: 1800 })
  .add('.morph-path', { d: svg.morphTo('.morph-target-c'), duration: 1800 });
```
`svg.morphTo()` não aceita uma string de path qualquer: ele precisa de um
**alvo real** (elemento ou seletor) que tenha um atributo `d` (ou `points`).
Por isso o componente renderiza dois `<path>` extras, ocultos com
`opacity: 0` (`.morph-target-b` e `.morph-target-c`), que servem só como
referência de forma para o morph. O path visível (`.morph-path`) se
transforma na forma do alvo indicado.

### 3. Outras correções de sintaxe v3 → v4 aplicadas no resto do código
- `easing` → `ease` (renomeado em toda a lib).
- Nomes de easing perderam o prefixo `ease`: `easeOutElastic` → `outElastic`,
  `easeInOutQuad` → `inOutQuad`.
- `direction: 'alternate'` → `alternate: true` (booleano).
- Dentro de keyframes, `{ value: x }` → `{ to: x }`.
- `anime.timeline()` → `createTimeline()` (import nomeado, não é mais método
  de um objeto `anime` default).
- `targets: '...'` dentro do objeto → primeiro argumento posicional de
  `animate()`/`.add()`.

## Checklist da atividade (4 animações pedidas)

| # | Requisito                                   | Onde |
|---|----------------------------------------------|------|
| 1 | CSS + ease-functions da biblioteca           | `CssAnimation.jsx` |
| 2 | Animação em elemento SVG                     | `SvgIconAnimation.jsx` |
| 3 | Motion Path com `svg.createMotionPath`       | `MotionPathAnimation.jsx` |
| 4 | Morph com `svg.morphTo`                      | `MorphAnimation.jsx` |

Os botões "Iniciar / Pausar / Retomar" no topo controlam as 4 animações ao
mesmo tempo, chamando `play()` / `pause()` / `resume()` (métodos nativos das
instâncias do animejs v4) via `ref` de cada componente.
