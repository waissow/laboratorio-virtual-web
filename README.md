![Laboratório Virtual — pH e misturas no navegador](imagens/banner-laboratorio-virtual-web.png)

*Identidade Web Wild — lava + roxo, Montserrat Thin nos títulos.*

# Laboratório Virtual — pH e misturas


Um béquer no navegador: você mistura ácido, base e água com os controles e vê o pH mudar na hora — número, cor do indicador e a conta aberta embaixo. Fiz porque pH é daqueles assuntos que só entra na cabeça mexendo: diluir, neutralizar, passar do ponto e ver o número pular.

## Como usar

Abre o `index.html` no navegador e pronto — sem servidor, sem instalar nada. HTML, CSS e JavaScript puros.

- **Ácido forte (HCl)** e **base forte (NaOH)**: volume e concentração nos sliders
- **Água**: entra pra diluir — repara que diluir ácido aproxima o pH de 7, mas nunca passa dele
- **Atalhos**: só água, tipo vinagre, neutralizar, tipo sabão

## A conta, sem esconder

É o modelo de sala de aula, ácido e base **fortes**:

```
mol H+  = concentração do ácido × volume do ácido
mol OH- = concentração da base  × volume da base
quem sobra manda: excesso ÷ volume total = concentração livre
pH = -log10[H+]        (ou 14 - pOH, se sobrar base)
```

A tela mostra essa conta com os seus números, do mesmo jeito que eu faria no caderno. E deixo dito no próprio site: vinagre e sabão de verdade são ácido/base **fracos**, dissociam só em parte — os atalhos são aproximação pelo pH, não a química completa deles. Número sem contexto engana, e em química isso importa.

## Como funciona

Três arquivos: `index.html` (a bancada), `style.css` (visual limpo, cards arredondados, responsivo) e `script.js` (a conta do pH, a cor do indicador interpolada na escala e os controles). Sem framework, sem `eval`, sem biblioteca — dá pra ler o código inteiro numa sentada, que é o ponto.

## Testes

A conta do pH roda fora do navegador também:

```bash
node -e "const {calcularPH}=require('./script.js'); console.log(calcularPH({volAcido:50,concAcido:0.1,volBase:50,concBase:0.1,volAgua:0}))"
# { ph: 7, ... } — neutralizou
```

## Licença

MIT — pode usar, estudar e adaptar. Se for da química também, me conta o que achou.

---

[Walysson Lima](https://github.com/waissow) · Caxias/MA · Engenharia de IA & Química
