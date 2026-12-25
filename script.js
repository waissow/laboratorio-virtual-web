"use strict";
/*
 * Laboratório Virtual — pH de mistura ácido forte + base forte + água.
 *
 * O modelo, sem esconder nada:
 *   mol H+  = concentração do ácido × volume do ácido
 *   mol OH- = concentração da base  × volume da base
 *   quem sobra manda: excesso / volume total = concentração livre
 *   pH = -log10[H+]  (ou 14 - pOH, se sobrar base)
 *
 * Ácido/base fracos (vinagre, sabão) NÃO seguem essa conta — eles
 * dissociam só em parte. Aqui é o modelo forte, de sala de aula.
 */

function calcularPH({ volAcido, concAcido, volBase, concBase, volAgua }) {
  // volumes em mL, concentrações em mol/L
  const volTotal = volAcido + volBase + volAgua;
  if (volTotal <= 0) return { ph: 7, excesso: 0, volTotal: 0, quem: "nada" };

  const molH = concAcido * (volAcido / 1000);
  const molOH = concBase * (volBase / 1000);
  const excesso = molH - molOH; // positivo = sobrou ácido

  if (Math.abs(excesso) < 1e-12) {
    return { ph: 7, excesso: 0, volTotal, quem: "neutro" };
  }
  const concLivre = Math.abs(excesso) / (volTotal / 1000);
  if (excesso > 0) {
    return { ph: -Math.log10(concLivre), excesso, volTotal, quem: "acido" };
  }
  return { ph: 14 + Math.log10(concLivre), excesso, volTotal, quem: "base" };
}

// Cor tipo indicador universal: vermelho -> verde -> roxo.
const PARADAS = [
  [0, [224, 52, 43]], [2, [240, 125, 24]], [4, [245, 197, 24]],
  [6, [156, 204, 60]], [7, [47, 168, 79]], [9, [27, 154, 170]],
  [11, [43, 108, 176]], [14, [85, 60, 154]],
];

function corDoPH(ph) {
  const p = Math.max(0, Math.min(14, ph));
  for (let i = 1; i < PARADAS.length; i++) {
    const [p1, c1] = PARADAS[i];
    if (p <= p1) {
      const [p0, c0] = PARADAS[i - 1];
      const t = (p - p0) / (p1 - p0);
      const rgb = c0.map((v, j) => Math.round(v + (c1[j] - v) * t));
      return `rgb(${rgb.join(",")})`;
    }
  }
  return "rgb(85,60,154)";
}

function rotuloDoPH(ph) {
  if (ph < 3) return "bem ácido";
  if (ph < 6.5) return "ácido";
  if (ph <= 7.5) return "neutro";
  if (ph <= 11) return "básico";
  return "bem básico";
}

// ------------------------------------------------------------------ tela

const $ = (id) => document.getElementById(id);
const fmt = (n, casas = 1) => n.toFixed(casas).replace(".", ",");

function lerControles() {
  return {
    volAcido: Number($("volAcido").value),
    concAcido: Number($("concAcido").value) / 100,
    volBase: Number($("volBase").value),
    concBase: Number($("concBase").value) / 100,
    volAgua: Number($("volAgua").value),
  };
}

function atualizar() {
  const m = lerControles();
  $("volAcidoOut").textContent = `${m.volAcido} mL`;
  $("volBaseOut").textContent = `${m.volBase} mL`;
  $("volAguaOut").textContent = `${m.volAgua} mL`;
  $("concAcidoOut").textContent = `${fmt(m.concAcido, 2)} mol/L`;
  $("concBaseOut").textContent = `${fmt(m.concBase, 2)} mol/L`;

  const r = calcularPH(m);
  const ph = Math.max(0, Math.min(14, r.ph));

  $("phNumero").textContent = fmt(ph);
  $("phRotulo").textContent = r.volTotal === 0 ? "béquer vazio" : rotuloDoPH(ph);
  $("escala").style.setProperty("--pos", `${(ph / 14) * 100}%`);
  $("escala").setAttribute("aria-label", `Escala de pH, marcador em ${fmt(ph)}`);

  const liquido = $("liquido");
  liquido.style.height = `${Math.min(100, (r.volTotal / 300) * 100)}%`;
  liquido.style.backgroundColor = corDoPH(ph);

  const molH = (m.concAcido * m.volAcido / 1000).toExponential(1);
  const molOH = (m.concBase * m.volBase / 1000).toExponential(1);
  $("conta").textContent = r.volTotal === 0
    ? "Coloca alguma coisa no béquer pra começar."
    : `H+  = ${fmt(m.concAcido, 2)} mol/L × ${m.volAcido} mL = ${molH} mol\n` +
      `OH- = ${fmt(m.concBase, 2)} mol/L × ${m.volBase} mL = ${molOH} mol\n` +
      `volume total ${r.volTotal} mL -> pH ${fmt(ph)}`;
}

const CENARIOS = {
  neutro:     { volAcido: 0,   volBase: 0,   volAgua: 100 },
  vinagre:    { volAcido: 10,  volBase: 0,   volAgua: 90, conc: 1 },  // 0,01 mol/L -> pH 3
  neutralizar:{ volAcido: 50,  volBase: 50,  volAgua: 0 },   // mesmo mol
  sabao:      { volAcido: 0,   volBase: 10,  volAgua: 90, conc: 1 },  // 0,01 mol/L -> pH 11
};

if (typeof document !== "undefined") {
  for (const id of ["volAcido", "concAcido", "volBase", "concBase", "volAgua"]) {
    $(id).addEventListener("input", atualizar);
  }
  document.querySelectorAll("[data-cenario]").forEach((botao) => {
    botao.addEventListener("click", () => {
      const c = CENARIOS[botao.dataset.cenario];
      $("volAcido").value = c.volAcido;
      $("volBase").value = c.volBase;
      $("volAgua").value = c.volAgua;
      $("concAcido").value = c.conc || 10;
      $("concBase").value = c.conc || 10;
      atualizar();
    });
  });
  atualizar();
}

// pra testar no Node sem navegador
if (typeof module !== "undefined") {
  module.exports = { calcularPH, corDoPH, rotuloDoPH };
}
