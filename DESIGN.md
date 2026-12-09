---
name: SPXia, site de vendas
description: A noite que amanhece. A página inicial é um dia inteiro e a rolagem é o relógio; a prova do produto é a própria página, onde a IA conduz um atendimento ao vivo.
colors:
  azul-pulso: "#001FDA"
  azul-pulso-hover: "#1A3BF2"
  azul-profundo: "#07174F"
  azul-horizonte: "#57B1D8"
  verde-pulso: "#1EC737"
  verde-pulso-hover: "#32D94B"
  verde-fundo: "#E2F7E6"
  noite: "#040D33"
  ceu-madrugada: "#0A2386"
  ceu-aurora: "#2F6FE0"
  ceu-alvorada: "#D7EDF8"
  papel: "#FFFFFF"
  chao: "#F4F6FD"
  tinta: "#07174F"
  tinta-2: "#4A5578"
  fio: "#E2E6F3"
  fio-interno: "#DDE2F4"
  contorno-apagado: "#8E9BD6"
  sobre-pulso: "#DBE2FF"
  sobre-profundo: "#C3CCEC"
  lua: "#F3F6FF"
typography:
  titulo:
    fontFamily: "Inter, sans-serif"
    fontSize: "clamp(2rem, 1rem + 3.3vw, 4rem)"
    fontWeight: 300
    lineHeight: 1.06
    letterSpacing: "-0.036em"
  titulo-capa:
    fontFamily: "Inter, sans-serif"
    fontSize: "clamp(2.125rem, 0.9rem + 3.9vw, 4.5rem)"
    fontWeight: 300
    lineHeight: 1.03
    letterSpacing: "-0.036em"
  titulo-oferta:
    fontFamily: "Inter, sans-serif"
    fontSize: "clamp(2.375rem, 1rem + 3.9vw, 4.5rem)"
    fontWeight: 300
    lineHeight: 1.04
    letterSpacing: "-0.036em"
  relogio-do-amanhecer:
    fontFamily: "Inter, sans-serif"
    fontSize: "clamp(3.5rem, 1.75rem + 6.5vw, 6rem)"
    fontWeight: 300
    lineHeight: 1
    letterSpacing: "-0.04em"
    fontFeature: "'tnum'"
  titulo-de-quadro:
    fontFamily: "Inter, sans-serif"
    fontSize: "clamp(1.5rem, 1.2rem + 1vw, 2rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  texto-grande:
    fontFamily: "Inter, sans-serif"
    fontSize: "clamp(1.25rem, 1rem + 1vw, 1.625rem)"
    fontWeight: 300
    lineHeight: 1.4
    letterSpacing: "-0.015em"
  apoio:
    fontFamily: "Inter, sans-serif"
    fontSize: "clamp(1.0625rem, 0.95rem + 0.5vw, 1.3125rem)"
    fontWeight: 400
    lineHeight: 1.55
  corpo:
    fontFamily: "Inter, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  pergunta:
    fontFamily: "Inter, sans-serif"
    fontSize: "clamp(1.125rem, 1rem + 0.5vw, 1.375rem)"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.02em"
  fala:
    fontFamily: "Inter, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.45
  botao:
    fontFamily: "Inter, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  navegacao:
    fontFamily: "Inter, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 500
    lineHeight: 1.2
  nota:
    fontFamily: "Inter, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.55
rounded:
  foco: "0.375rem"
  ponta-da-fala: "0.375rem"
  campo: "0.875rem"
  janela-interna: "1rem"
  fala: "1.25rem"
  canto: "1.75rem"
  tela: "2rem"
  pilula: "999px"
spacing:
  coluna-max: "80rem"
  coluna-lado: "clamp(1.25rem, 4vw, 2.5rem)"
  faixa-vertical: "clamp(3.75rem, 6.5vw, 6.5rem)"
  cabecalho: "4.5rem"
  alvo-minimo: "2.75rem"
  botao-altura: "3.5rem"
  campo-altura: "3.75rem"
components:
  botao-chamar:
    backgroundColor: "{colors.verde-pulso}"
    textColor: "{colors.azul-profundo}"
    typography: "{typography.botao}"
    rounded: "{rounded.pilula}"
    padding: "0 1.75rem"
    height: "{spacing.botao-altura}"
  botao-chamar-hover:
    backgroundColor: "{colors.verde-pulso-hover}"
  botao-chamar-pequeno:
    backgroundColor: "{colors.verde-pulso}"
    textColor: "{colors.azul-profundo}"
    rounded: "{rounded.pilula}"
    padding: "0 1.125rem"
    height: "{spacing.alvo-minimo}"
  botao-chamar-espera:
    backgroundColor: "{colors.chao}"
    textColor: "{colors.tinta-2}"
    rounded: "{rounded.pilula}"
  link-seguir:
    textColor: "{colors.azul-pulso}"
    height: "{spacing.alvo-minimo}"
  campo-do-pedido:
    backgroundColor: "{colors.azul-profundo}"
    textColor: "{colors.papel}"
    rounded: "{rounded.pilula}"
    padding: "0 4.25rem 0 1.5rem"
    height: "{spacing.campo-altura}"
  ramo:
    textColor: "{colors.sobre-profundo}"
    rounded: "{rounded.pilula}"
    padding: "0 1rem"
    height: "2.5rem"
  fala-cliente:
    backgroundColor: "{colors.chao}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.fala}"
    padding: "0.625rem 0.9375rem 0.6875rem"
  fala-ia:
    backgroundColor: "{colors.azul-pulso}"
    textColor: "{colors.papel}"
    rounded: "{rounded.fala}"
    padding: "0.625rem 0.9375rem 0.6875rem"
  tela-da-conversa:
    backgroundColor: "{colors.papel}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.tela}"
  janela-da-manha:
    backgroundColor: "{colors.papel}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.canto}"
  quadro-de-solucao:
    backgroundColor: "{colors.chao}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.canto}"
    padding: "clamp(1.5rem, 2.6vw, 2.25rem)"
  quadro-de-solucao-noite:
    backgroundColor: "{colors.azul-profundo}"
    textColor: "{colors.papel}"
  medicao:
    backgroundColor: "{colors.papel}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.canto}"
  fecho:
    backgroundColor: "{colors.azul-pulso}"
    textColor: "{colors.papel}"
  opcao-da-agenda:
    backgroundColor: "{colors.papel}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.campo}"
    height: "3.25rem"
  opcao-da-agenda-marcada:
    backgroundColor: "{colors.azul-pulso}"
    textColor: "{colors.papel}"
---

# Design System: SPXia, site de vendas

Escopo: a casca (cabeçalho com relógio, menu do celular, rodapé), a página inicial (`/`) e as páginas de oferta (`/chat-spx`, `/voxia`, `/automacoes`, `/consultoria`, `/sobre`). `/diagnostico` e as páginas legais só recebem a casca. `/login`, `/checkout`, `/admin` e `/redefinir-senha` são a área do cliente e ficam fora: este sistema não vale ali. O mundo vive dentro de `.mundo` (a casca o aplica), de propósito, para não tocar nessas rotas. Os tokens do mundo estão em `app/marca.css` e são expostos ao Tailwind em `app/globals.css`; os tokens shadcn (`--primary`, `--muted` etc.) servem à área do cliente.

## Overview

**Creative North Star: "A noite que amanhece"**

A página inicial é um dia inteiro e a rolagem é o relógio. Abre às 23:04, a hora em que o cliente da empresa escreve e ninguém responde; a espera é medida na tela; o céu clareia até as 08:00; a manhã mostra o que a equipe encontra; as dobras seguintes passam pelo dia (09:30, 11:00, 13:30, 15:30, 17:00, 18:00) e o relógio do cabeçalho volta às 23:04 no rodapé. Cada dobra declara a própria hora (`data-hora`), e `lib/site/dia.ts` costura as horas à posição de rolagem, sem nunca andar para trás.

Duas superfícies fazem o mundo: a noite (Azul Noite descendo a Azul Profundo, madrugada e aurora em camadas) e o dia (branco, com o Chão azulado `#F4F6FD` em faixas alternadas). A tinta é uma só, o Azul Profundo, em todo texto sobre claro. A prova do produto não é depoimento: é a própria página. O visitante escreve o que a empresa vende e uma IA monta e conduz o atendimento ali, numa tela acesa dentro da capa; as páginas de oferta mostram cada produto como interface (conversa anotada, ligação, cobrança, ata).

Inter em frase leve (300) com o fecho em negrito (700) é a voz tipográfica. As formas do símbolo da marca, cortadas pelo quadro, e a estrela de quatro pontas são o ornamento; os mascotes e as pessoas aparecem recortados sobre a forma. O movimento é de rolagem: o peso da letra, o céu, a régua e as cenas presas andam com a posição da página, e tudo tem um estado de repouso com tudo à vista.

**Key Characteristics:**
- A rolagem é o tempo; cada dobra tem hora, e o relógio do cabeçalho a mostra.
- Cenas presas (`position: sticky`) só com script e movimento permitido; sem isso a página é estática e completa.
- Título leve com fecho em negrito que ganha peso palavra a palavra.
- Cantos grandes (1.75rem em quadros, 2rem na tela da conversa) e pílula em tudo que se toca.
- Profundidade por sombra longa e baixa em peças-interface; faixas e quadros são chapados.
- Verde só em ação e confirmação.

## Colors

Azul de noite que clareia até o branco do dia, um azul vivo para o que fala e se toca, um verde só para agir.

### Primary
- **Azul Pulso** (#001FDA): a cor de quem fala e de quem se escolhe. Fala da IA, texto de ação sobre claro (`.seguir`), anel de foco sobre claro, caret e seleção, marca do rosto da IA, opção marcada da agenda, números dos passos, bloco do fecho (`.fecho__bloco`). Hover de botão azul: `#1A3BF2`.

### Secondary
- **Azul Profundo** (#07174F): a tinta de todo texto sobre claro; fundo do rodapé, do menu de celular, do quadro VoxIA, do quadro da ata e do campo escuro; rótulo sobre o botão verde.
- **Azul Noite** (#040D33): o alto do céu e o fundo atrás da barra de rolagem enquanto é noite na página.
- **Azul Horizonte** (#57B1D8): acento sobre azul. Janela da IA na régua da espera, onda da ligação, título do rodapé, seleção sobre noite, estrela do rodapé, o horizonte do céu da aurora. Não é cor de texto sobre claro nem de fundo de seção.

### Tertiary
- **Verde Pulso** (#1EC737): ação e confirmação. O botão de chamar (`.chamar`, hover `#32D94B`), o selo "combinado" da conversa, o passo aprovado de uma cobrança, o ícone de ligação concluída. Sobre branco dá 2,3:1: nunca texto; rótulo sobre ele é Azul Profundo. O fundo claro de confirmação é `#E2F7E6`.

### Neutral
- **Papel** (#FFFFFF): a tela da conversa, a janela da manhã, as medições, a agenda, o recado.
- **Chão** (#F4F6FD): faixas alternadas, quadros de solução, fala do cliente, campo do recado, resumo da manhã.
- **Tinta 2** (#4A5578): texto de apoio sobre claro.
- **Fio** (#E2E6F3) e **Fio interno** (#DDE2F4): divisórias de 1px sobre claro; sobre noite, branco a 16% e 22%.
- **Sobre Pulso** (#DBE2FF) e **Sobre Profundo** (#C3CCEC): texto de apoio sobre Azul Pulso e sobre Azul Profundo ou noite.
- **Céu**: noite `#040D33` a `#07174F` a `#0A1F6A`; madrugada `#061242` a `#0B2FD0`; aurora `#0B2AA8` a `#2F6FE0` a `#57B1D8` a `#D7EDF8`, que termina em branco. A lua é `#F3F6FF`.
- **Contornos de controle**: `#C4CDF0` (ideia, hover do recado), `#8E9BD6` (passo em aberto, ponto vazio), `#B6C0E8` (botão já aprovado).

### Named Rules
**The Green Is Action Rule.** Verde Pulso aparece em ação e confirmação: o botão de chamar, o selo de combinado, o passo aprovado. Não é texto, não é fundo de seção, não entra no céu. Enquanto uma ação não está pronta (agenda sem dia e horário), o botão vira Chão com texto Tinta 2 (`.chamar--espera`).

**The Night Is Blue Rule.** A noite é azul-marinho (Noite, Profundo, madrugada e aurora), nunca preta nem cinza. A luz do amanhecer chega ao branco do dia; não há segunda cor de destaque no céu.

**The Ring Follows The Surface Rule.** Anel de foco de 2px com 3px de afastamento: Azul Pulso sobre claro, branco sobre noite, sobre Azul Profundo, sobre o cabeçalho de noite e sobre o fecho. Campos de texto trocam o anel pela borda (Pulso sobre claro, branca sobre noite).

## Typography

**Display Font:** Inter (variável, `next/font`, variável CSS `--font-inter`), com `sans-serif` de reserva
**Body Font:** Inter
**Label/Mono Font:** não existe; sem monoespaçada e sem serifa.

**Character:** uma família só. O contraste vem do peso, não de uma segunda fonte: frase leve (300) que termina em palavra negrita (700), e números que mudam sempre tabulares. O corpo é 400 e as frases de interface (nome, botão, pergunta) pesam 600 a 700.

### Hierarchy
- **Título de capa** (300, `clamp(2.125rem, 0.9rem + 3.9vw, 4.5rem)`, 1.03, -0.036em): `h1` da capa; na tela de 1000px+ também encolhe com a altura (`max(2.5rem, 8.4vh)`) para pergunta e ramos caberem na primeira tela.
- **Título de oferta** (300, `clamp(2.375rem, 1rem + 3.9vw, 4.5rem)`, 1.04, -0.036em): `h1` das páginas de oferta.
- **Título de dobra** (300, `clamp(2rem, 1rem + 3.3vw, 4rem)`, 1.06, -0.036em, `text-wrap: balance`): `h2`. O `strong` dentro dele é 700; em `.titulo--duas` o fecho em negrito vai para a própria linha. Na coluna estreita do lado cai para `clamp(2rem, 1rem + 2.1vw, 2.875rem)`.
- **Relógio do amanhecer** (300, `clamp(3.5rem, 1.75rem + 6.5vw, 6rem)`, 1, -0.04em, tabular): a hora que corre entre 05:00 e 08:00.
- **Título de quadro** (700, `clamp(1.5rem, 1.2rem + 1vw, 2rem)`, 1.1, -0.03em): nome de solução e de rotina.
- **Texto grande** (300, `clamp(1.25rem, 1rem + 1vw, 1.625rem)`, 1.4): frase de abertura de bloco.
- **Apoio** (400, `clamp(1.0625rem, 0.95rem + 0.5vw, 1.3125rem)`, 1.55, até 34em, `text-wrap: pretty`): leitura sob o título, em Tinta 2 (Sobre Profundo na noite).
- **Corpo** (400, 1rem, 1.6): padrão do `.mundo`.
- **Pergunta** (600, `clamp(1.125rem, 1rem + 0.5vw, 1.375rem)`, 1.3, -0.02em): `summary` das perguntas frequentes.
- **Fala** (400, 0.9375rem, 1.45): balão da conversa; na capa e na espera sobe até 1.125rem.
- **Botão** (700, 1.0625rem, -0.01em; pequeno 0.9375rem).
- **Navegação** (500, 0.9375rem; página atual em 700). No menu do celular: 300, 1.625rem, página atual em 700.
- **Nota** (400, 0.875rem, 1.55): legendas e avisos de medição.

### Named Rules
**The Light Phrase, Bold Close Rule.** Todo título é leve e fecha em negrito. O negrito é o fecho da frase, não a frase inteira.

**The Reserved Width Rule.** Cada palavra que ganha peso reserva a largura do negrito (`.peso::after`, invisível), então nada muda de lugar enquanto o peso cresce.

**The Tabular Rule.** Todo número que muda ou se compara (relógio, cronômetro da espera, hora da fala, horário da agenda, endereço) usa `font-variant-numeric: tabular-nums`.

**The Stepped Weight Rule.** O peso sobe em degraus, nunca contínuo: cada peso por tamanho custa uma versão da fonte. Na capa são nove degraus de 50 (300 a 700) em `steps` temporizados; nos demais títulos, quatro degraus (300, 400, 500, 600, 700, ligados à rolagem por `animation-timeline: view()`, só onde o navegador a conhece). `lib/site/pesos.ts` monta as versões antes da rolagem.

## Layout

Coluna única (`.coluna`): largura até 80rem, recuo lateral `clamp(1.25rem, 4vw, 2.5rem)`. Cada faixa respira `clamp(3.75rem, 6.5vw, 6.5rem)` em cima e embaixo; duas faixas brancas seguidas dividem um respiro só. A fronteira entre faixas é a troca de fundo (branco, Chão, Profundo), sem moldura. O título pertence ao que vem depois: mais espaço acima dele do que abaixo.

Grades em proporção, sempre com `minmax(0, ...)`: capa 1fr e 27rem (texto e tela); título e conteúdo 4fr e 7fr; medições em 12 colunas; quadros de solução em 12 colunas (7 e 5); começo 6fr e 5fr; fecho 6fr e 5fr; capa de oferta 7fr e 5fr; rodapé em quatro colunas. Títulos laterais ficam presos (`sticky`) ao lado do conteúdo em 1000px+.

Breakpoints em uso: 340, 480, 560, 640, 700, 720, 760, 900, 1000 (o ponto que decide cena presa e duas colunas), 1100 (nav completa no cabeçalho e a pessoa recortada na manhã) e 1535 (acima disso a lua vive no céu preso; abaixo, é um desenho preso à capa). Alturas também decidem: a espera só fica presa com 31.5rem (abaixo de 1000px) ou 38.75rem (1000px+) de altura; abaixo disso a régua fica em repouso, inteira. Alvos de toque: no mínimo 2.75rem.

Cenas presas (`data-palco`): a espera (palco preso pelo pé, 110svh de rolagem), o amanhecer (preso pelo alto, 100lvh, mais 135svh), a janela da conversa anotada do Chat SPX. A hora de uma cena presa corre da inicial à final enquanto o palco está preso (`cursoPreso`, em `dia.ts`).

## Elevation & Depth

Híbrido. Faixas, quadros de solução e medições são chapados (cor inteira, sem sombra). A profundidade vem das peças-interface, que parecem telas acesas: sombra longa, baixa e azulada, com deslocamento vertical grande e espalhamento negativo, sempre difusa. Sombra de azul sobre branco, preta-azulada sobre noite. A forma do símbolo atrás de uma peça é uma camada de opacidade baixa, não sombra.

### Shadow Vocabulary
- **Tela acesa** (`box-shadow: 0 56px 80px -38px rgb(1 5 24 / 0.9), 0 20px 40px -20px rgb(1 5 24 / 0.6)`): a tela da conversa sobre a noite.
- **Janela sobre branco** (`box-shadow: 0 50px 80px -48px rgb(7 23 79 / 0.45), 0 18px 36px -24px rgb(7 23 79 / 0.22)`): a janela da manhã e a conversa anotada.
- **Peça de chão** (`box-shadow: 0 44px 70px -48px rgb(7 23 79 / 0.5)`; agenda `0 40px 70px -40px rgb(4 13 51 / 0.7)`): o recado e a agenda.
- **Papel pequeno** (`box-shadow: 0 24px 40px -28px rgb(7 23 79 / 0.5)`): o papel da cobrança.
- **Botão verde** (`box-shadow: 0 16px 28px -16px rgb(30 199 55 / 0.85)`; hover `0 22px 34px -16px rgb(30 199 55 / 0.9)`): brilho verde baixo; o botão pequeno não leva sombra.
- **Quadro levantado** (`box-shadow: 0 34px 50px -34px rgb(7 23 79 / 0.45)`, com ponteiro fino): só no hover do quadro de solução.

### Named Rules
**The Lit Screen Rule.** Só o que é interface (tela, janela, papel de cobrança, agenda) tem sombra. Faixa, quadro de texto e medição ficam chapados.

**The Soft Shadow Rule.** Toda sombra é difusa e de espalhamento negativo. Nenhuma sombra dura deslocada.

## Shapes

Grandes cantos arredondados em tudo que é peça, pílula em tudo que se toca. Quadros de solução, medições, janela da manhã, recado e agenda usam `1.75rem` (`--canto`); a tela da conversa usa `2rem`; o bloco de fecho usa `clamp(1.75rem, 4vw, 3rem)`. Botões, campo do pedido, ramos, selo de combinado, pontos e barras de onda são `999px`.

O balão de fala tem `1.25rem` em três vértices e `0.375rem` no vértice do lado de quem fala (esquerda para o cliente, direita para a IA). Papéis internos (cobrança) usam `1rem`; opção da agenda `0.875rem`; janela de medida da régua `0.625rem`.

A forma do símbolo (734 por 691, máscara de `simbolo-azul.svg`) é o recorte recorrente: atrás do desenho da capa de oferta, atrás da pessoa da manhã, a 7% no fecho, a 6% atrás da conversa anotada. É cortada pelo quadro de propósito. A estrela de quatro pontas marca o fim da espera, a nota do rodapé e a contagem de conversas novas.

## Components

### Botão de chamar (`.chamar`, `.chamar--p`)
Pílula verde chapada, rótulo em Azul Profundo, 700, ícone do WhatsApp à esquerda, 3.5rem de altura (pequeno 2.75rem, no cabeçalho). No celular até 479px o botão do cabeçalho vira só o ícone, com o rótulo para leitor de tela. **Hover** (verde `#32D94B`): sobe 2px, sombra mais funda, 0.3s na curva de saída da marca. **Ativo:** volta a 0 e encolhe a 0.98. Cada dobra tem um, com a mensagem de WhatsApp escrita no assunto dela. Variante de espera: `.chamar--espera`.

### Link de seguir (`.seguir`)
Texto 600 em Azul Pulso (branco sobre noite e sobre escuro), seta de 1.125rem que anda 4px no hover (a seta de descer, para baixo). Sublinha no hover. É o caminho secundário de cada dobra.

### Campo do pedido (`.pedido__campo`)
A pergunta da capa: pílula de 3.75rem, fundo branco a 7%, borda branca a 34%, texto branco; no foco a borda vira branca e o fundo sobe a 12%. Dentro dele, o botão branco redondo com seta (`.pedido__ver`), que no celular é só ícone. Abaixo, ramos de negócio (`.ramo`): pílulas de contorno branco a 26% que viram branco no hover; no celular formam uma linha única que desliza de lado até a borda da tela.

### Tela da conversa (`.tela`, `.fala`)
Papel branco, `2rem`, rosto da IA em círculo Azul Pulso, nome 700 e estado com ponto azul. A tela tem tamanho fixo (`--tela-alta`, no `.palco`): a altura segue a tela do aparelho, nunca o tamanho da conversa; o que não cabe rola por dentro, e a legenda e o lugar do botão (`.palco__quero`) já existem desde o começo, então nada em volta sai do lugar. As falas empilham de baixo para cima (`column-reverse`) e o topo some sob uma máscara de 1.125rem. Fala do cliente em Chão, à esquerda; fala da IA em Azul Pulso, branca, à direita; hora tabular no canto. O selo "combinado" é pílula em `#E2F7E6` com ícone verde. Sugestões (`.ideia`): contorno `#C4CDF0`, texto Azul Pulso. Campo de envio: pílula em Chão e botão redondo azul. Cada peça entra em 0.45s, subindo 10px e crescendo de 0.97 a 1.

### Janela da manhã (`.janela`)
O que a equipe encontra: barra com marca azul, conversa da noite à esquerda e resumo em Chão com próximo passo à direita (a partir de 760px). No celular só o fim da conversa. Em 1100px+ a pessoa da equipe, recortada, entra por cima da borda sobre a forma do símbolo.

### Régua da espera (`.regua`, `.raia`)
Duas raias sobre a noite: a janela da IA (Horizonte a 34%, contorno Horizonte) e a da pessoa (branco a 14%). Uma linha branca de 2px cresce da mensagem do cliente até a janela; a estrela marca onde a resposta chega. O eixo de minutos é tabular. O cronômetro (`.espera__ha`, 300) é a frase "esperando há" e só existe com a rolagem; em repouso a régua basta.

### Medições (`.medicao`)
Cartão branco `1.75rem` sobre faixa Chão. A frase tem rótulo leve e número em negrito (Tinta). Os pontos são uma por conversa: Azul Pulso nas aprovadas, Azul Profundo nas com erro, contorno vazio onde a conta não fecha. Dez estrelas contam as conversas novas. Números só em ordem de grandeza e anônimos; vêm de `lib/site/prova.ts`.

### Quadro de solução (`.quadro`)
Bloco inteiro é link: título 700, frase em Tinta 2, "ir" em Azul Pulso e um pedaço da tela do produto (canais, onda de ligação, lista de aprovação). Chão, ou Profundo no VoxIA. Hover com ponteiro fino: sobe 4px, a seta anda 4px. No quadro de automações, passar o cursor aprova o passo (círculo vira verde).

### Passos e recado (`.passos`, `.recado`)
Passos numerados (a ordem é a informação), número em Azul Pulso. O recado é o texto do WhatsApp já escrito num balão que o visitante edita (`field-sizing: content`), com botão verde de largura total, preso em 1000px+.

### Perguntas (`.pergunta`)
`details` com filete de 1px, `summary` 600, sinal de mais feito de duas barras de 2px dentro de círculo Chão, que gira a 180° e vira menos ao abrir (0.4s na curva de saída). Resposta até 36em.

### Cabeçalho com relógio (`.cabecalho`)
Fixo (`sticky`), 4.5rem. Logo, relógio tabular com fio à esquerda, navegação em pílula (hover Azul Pulso a 8%, página atual em 700), botão verde pequeno e, até 1100px, menu. O fundo é opaco só depois de rolar: branco com fio sobre o dia; sobre a noite, a cor do alto do céu (escrita por `ceu.tsx` em `--ceu-alto`), que se desfaz embaixo. Durante o amanhecer fica sem fundo e o conteúdo se apaga enquanto a luz passa. A troca dia e noite é instantânea (logo, cor da letra, fundo). O relógio some abaixo de 340px. Menu do celular: folha Azul Profundo em tela cheia, abre por recorte (0.4s), links de 1.625rem.

### Rodapé e fecho (`.rodape`, `.fecho`)
O fecho é um bloco Azul Pulso arredondado com a forma do símbolo a 7%, título, agenda e botão verde. O rodapé é Azul Profundo, assinatura grande, estrelas, colunas de links em Sobre Profundo (branco no hover) e a hora final.

### Capa de oferta (`.capa-oferta`)
Título à esquerda; à direita, o desenho de pé sobre a forma do símbolo cortada pelo quadro (Horizonte, ou Profundo na versão noite). A forma sobe e o desenho chega ao entrar; o desenho flutua e a sombra encolhe (7s), pausados com a capa fora da tela.

## Do's and Don'ts

### Do:
- **Do** dar a cada dobra da página inicial uma hora (`data-hora`) e deixar o relógio do cabeçalho segui-la; 23:04 abre e fecha o dia.
- **Do** escrever primeiro o estado de repouso, com tudo à vista, e só então a cena presa (`.noite[data-vivo]`, `@supports (animation-timeline: view())`, `prefers-reduced-motion: no-preference`).
- **Do** usar Verde Pulso só em ação e confirmação, com rótulo em Azul Profundo, e dar um botão a cada dobra com a mensagem do assunto dela.
- **Do** fechar todo título em negrito, reservando a largura do negrito em cada palavra que ganha peso.
- **Do** usar algarismo tabular em todo número que muda.
- **Do** escrever o estado de uma conversa em frase ("combinado", "IA atendendo"), no balão ou no selo.
- **Do** dar à peça-interface a sombra longa, baixa e difusa; e deixar faixas e quadros chapados.
- **Do** pausar animação infinita com a dobra fora da tela (`[data-fora]`).
- **Do** manter a prova anônima e em ordem de grandeza, lida de `lib/site/prova.ts`; o que depende de autorização fica fora da página até a autorização chegar.
- **Do** manter alvos de toque de pelo menos 2.75rem.

### Don't:
- **Don't** usar Verde Pulso como texto, borda, fundo de seção ou enfeite.
- **Don't** usar Azul Horizonte como texto sobre claro: ali ele some.
- **Don't** introduzir segunda família, monoespaçada ou serifa.
- **Don't** pôr sombra dura deslocada, nem sombra em faixa ou quadro de texto em repouso.
- **Don't** mudar o peso da letra de forma contínua: sempre em degraus.
- **Don't** deixar o fundo atrás da barra de rolagem branco enquanto é noite na página.
- **Don't** colocar nome, logotipo ou depoimento de cliente sem autorização escrita.
- **Don't** aplicar este sistema em `/login`, `/checkout`, `/admin` e `/redefinir-senha`.
- **Don't** esconder conteúdo atrás do movimento: sem script ou com "reduzir movimento", tudo está à vista.

## Divergências e pontos não canonizados

Desvios que o build mantém de propósito, registrados como fatos e não como regra para telas novas:
- **Animação infinita** (pausada com a dobra fora da tela, desligada com "reduzir movimento"): os pontos de "digitando" (`.digitando i`, 1.1s), a onda da ligação (`.ligacao__onda i`, 1.15s), o pulso da voz (`voz-pulsa`, 1.15s) e a flutuação do desenho da capa de oferta (7s). Telas novas não ganham animação infinita sem ser prova de atividade.
- **Rolagem suave**: `conversa.tsx` leva a tela da conversa ao alto com `scrollIntoView` suave (automático com "reduzir movimento"). O CSS do mundo não define `scroll-behavior`; as âncoras usam `scroll-padding-top` (cabeçalho mais 1rem). O `scroll-behavior: smooth` que existe em `legacy/` não faz parte do mundo.
- **Peso da letra ligado à rolagem** (`animation-timeline: view()`): só onde o navegador a conhece; sem ela, ou com "reduzir movimento", o fecho do título já está em negrito (700). O peso muda em degraus, não contínuo.
- **Elevação ao passar o cursor** (botão 2px, quadro 4px, seta 3px a 6px): só com ponteiro fino (`hover: hover`) nos quadros e campo; o botão verde sobe em qualquer ponteiro.
- **Medidas fixas em repouso** no amanhecer (`padding-top: 27rem`, forma a `8.5rem`) existem só para a imagem parada; ao vivo a cena é medida pela altura da tela.
- Os tokens shadcn de `app/globals.css` (`--primary`, `--radius: 0.875rem` e outros) servem à área do cliente e não são o sistema de vendas.
