![Laboratório Virtual Web — pH e misturas no navegador](banner-laboratorio-virtual-web.jpg)

# Laboratório Virtual Web

Fiz um béquer no navegador porque pH, pra mim, só entra na cabeça mexendo. Misturo ácido, base e água nos controles e vejo o pH mudar na hora — o número, a cor do indicador e a conta aberta embaixo, do mesmo jeito que eu faria no caderno.

## Como eu uso

Abro o `index.html` no navegador e pronto: sem servidor, sem instalar nada, sem framework. HTML, CSS e JavaScript puros, dá pra ler o código inteiro numa sentada.

- **Ácido forte (HCl)** e **base forte (NaOH)** — volume e concentração nos sliders
- **Água** — entra pra diluir; diluir um ácido aproxima o pH de 7, mas nunca passa dele
- **Atalhos** — só água, tipo vinagre, neutralizar, tipo sabão

## A conta, sem esconder

É o modelo de sala de aula, ácido e base **fortes**:

```
mol H+  = concentração do ácido × volume do ácido
mol OH- = concentração da base  × volume da base
quem sobra manda: excesso ÷ volume total = concentração livre
pH = -log10[H+]        (ou 14 - pOH, se sobrar base)
```

Deixo dito no próprio site: vinagre e sabão de verdade são ácido/base **fracos**, dissociam só em parte. Os atalhos são aproximação pelo pH, não a química completa deles — número sem contexto engana, e em química isso importa.

Pra conferir a conta fora do navegador:

```bash
node -e "const {calcularPH}=require('./script.js'); console.log(calcularPH({volAcido:50,concAcido:0.1,volBase:50,concBase:0.1,volAgua:0}))"
# { ph: 7, ... } — neutralizou
```

## Licença

MIT — pode usar, estudar e adaptar. Se for da química também, me conta o que achou.

---

Walysson Lima · Caxias/MA · Engenharia de IA & Química
