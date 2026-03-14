import { useState } from "react";

const palette = {
  bg: "#09090f",
  surface: "#111118",
  card: "#16161f",
  border: "#2a2a3a",
  gold: "#c9a84c",
  goldLight: "#e8c97a",
  red: "#c0392b",
  redSoft: "#e74c3c",
  jade: "#2ecc71",
  jadeDark: "#1a7a45",
  text: "#e8e8f0",
  muted: "#7a7a9a",
  ink: "#d4d4e8",
};

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@400;600;700&family=DM+Mono:wght@300;400;500&family=Crimson+Pro:ital,wght@0,300;0,400;0,600;1,300;1,400&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background: ${palette.bg};
    color: ${palette.text};
    font-family: 'Crimson Pro', Georgia, serif;
    min-height: 100vh;
  }

  .dashboard {
    max-width: 1100px;
    margin: 0 auto;
    padding: 40px 24px 80px;
  }

  .header {
    text-align: center;
    padding: 60px 0 48px;
    border-bottom: 1px solid ${palette.border};
    margin-bottom: 56px;
    position: relative;
  }

  .header::before {
    content: '⛩';
    font-size: 28px;
    display: block;
    margin-bottom: 16px;
    opacity: 0.7;
  }

  .header-eyebrow {
    font-family: 'DM Mono', monospace;
    font-size: 11px;
    letter-spacing: 0.25em;
    color: ${palette.gold};
    text-transform: uppercase;
    margin-bottom: 16px;
  }

  .header h1 {
    font-family: 'Noto Serif SC', serif;
    font-size: clamp(28px, 5vw, 48px);
    font-weight: 700;
    color: ${palette.text};
    line-height: 1.1;
    letter-spacing: -0.01em;
  }

  .header h1 span { color: ${palette.gold}; }

  .header-sub {
    margin-top: 14px;
    font-size: 17px;
    color: ${palette.muted};
    font-style: italic;
    font-weight: 300;
  }

  .section { margin-bottom: 56px; }

  .section-label {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 28px;
  }

  .section-label .num {
    font-family: 'DM Mono', monospace;
    font-size: 10px;
    color: ${palette.gold};
    letter-spacing: 0.2em;
    opacity: 0.7;
  }

  .section-label h2 {
    font-family: 'Noto Serif SC', serif;
    font-size: 22px;
    font-weight: 600;
    color: ${palette.text};
  }

  .section-label .icon {
    font-size: 18px;
    margin-left: auto;
  }

  .divider {
    height: 1px;
    background: linear-gradient(to right, ${palette.gold}44, transparent);
    margin-bottom: 32px;
  }

  .card {
    background: ${palette.card};
    border: 1px solid ${palette.border};
    border-radius: 12px;
    padding: 28px 32px;
    margin-bottom: 16px;
  }

  .card-gold {
    border-color: ${palette.gold}44;
    background: linear-gradient(135deg, ${palette.card}, #1a1810);
  }

  .card-red {
    border-color: ${palette.red}55;
    background: linear-gradient(135deg, ${palette.card}, #1a0e0e);
  }

  .card-jade {
    border-color: ${palette.jade}33;
    background: linear-gradient(135deg, ${palette.card}, #0e1a12);
  }

  .card h3 {
    font-family: 'Noto Serif SC', serif;
    font-size: 16px;
    color: ${palette.goldLight};
    margin-bottom: 16px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .grid-2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
  }

  @media (max-width: 640px) {
    .grid-2 { grid-template-columns: 1fr; }
  }

  .rule-box {
    background: #0d0d16;
    border: 1px solid ${palette.gold}33;
    border-left: 3px solid ${palette.gold};
    border-radius: 0 8px 8px 0;
    padding: 16px 20px;
    margin-bottom: 14px;
    font-size: 15px;
    line-height: 1.7;
    color: ${palette.ink};
  }

  .rule-box strong {
    color: ${palette.goldLight};
    font-family: 'DM Mono', monospace;
    font-size: 14px;
  }

  .tone-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 14px;
  }

  .tone-table th {
    font-family: 'DM Mono', monospace;
    font-size: 10px;
    letter-spacing: 0.15em;
    color: ${palette.gold};
    text-transform: uppercase;
    padding: 10px 14px;
    text-align: left;
    border-bottom: 1px solid ${palette.border};
  }

  .tone-table td {
    padding: 10px 14px;
    border-bottom: 1px solid ${palette.border}66;
    color: ${palette.ink};
    font-size: 14px;
  }

  .tone-table tr:last-child td { border-bottom: none; }
  .tone-table tr:hover td { background: ${palette.border}33; }

  .tone-badge {
    font-family: 'DM Mono', monospace;
    font-size: 17px;
    color: ${palette.goldLight};
  }

  .tone-num {
    display: inline-block;
    width: 22px;
    height: 22px;
    background: ${palette.gold}22;
    border: 1px solid ${palette.gold}44;
    border-radius: 50%;
    text-align: center;
    line-height: 22px;
    font-family: 'DM Mono', monospace;
    font-size: 11px;
    color: ${palette.gold};
    margin-right: 6px;
  }

  .stroke-rule {
    display: flex;
    gap: 20px;
    align-items: flex-start;
    padding: 20px 0;
    border-bottom: 1px solid ${palette.border}66;
  }

  .stroke-rule:last-child { border-bottom: none; }

  .stroke-num {
    font-family: 'DM Mono', monospace;
    font-size: 11px;
    color: ${palette.gold};
    letter-spacing: 0.1em;
    min-width: 28px;
    padding-top: 2px;
  }

  .stroke-content h4 {
    font-family: 'Noto Serif SC', serif;
    font-size: 15px;
    color: ${palette.text};
    margin-bottom: 6px;
  }

  .stroke-content p {
    font-size: 14px;
    color: ${palette.muted};
    line-height: 1.6;
  }

  .hanzi-demo {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    background: #0d0d16;
    border: 1px solid ${palette.border};
    border-radius: 8px;
    padding: 8px 16px;
    margin-top: 10px;
  }

  .hanzi-char {
    font-family: 'Noto Serif SC', serif;
    font-size: 32px;
    color: ${palette.gold};
  }

  .hanzi-label {
    font-family: 'DM Mono', monospace;
    font-size: 11px;
    color: ${palette.muted};
  }

  .mianzi-banner {
    background: linear-gradient(135deg, #1a0e0e 0%, #0d0d16 100%);
    border: 1px solid ${palette.red}44;
    border-radius: 12px;
    padding: 32px;
    margin-bottom: 16px;
    position: relative;
    overflow: hidden;
  }

  .mianzi-banner::before {
    content: '面';
    position: absolute;
    right: 20px;
    top: 50%;
    transform: translateY(-50%);
    font-family: 'Noto Serif SC', serif;
    font-size: 120px;
    color: ${palette.red}11;
    line-height: 1;
    pointer-events: none;
  }

  .mianzi-banner h3 {
    font-family: 'Noto Serif SC', serif;
    font-size: 20px;
    color: #e74c3c;
    margin-bottom: 12px;
  }

  .mianzi-banner p {
    font-size: 15px;
    line-height: 1.8;
    color: ${palette.ink};
    max-width: 600px;
  }

  .mianzi-banner .tag {
    display: inline-block;
    font-family: 'DM Mono', monospace;
    font-size: 10px;
    color: ${palette.red};
    border: 1px solid ${palette.red}44;
    border-radius: 4px;
    padding: 2px 8px;
    margin-bottom: 12px;
    letter-spacing: 0.15em;
    text-transform: uppercase;
  }

  .flashcard-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
    gap: 14px;
  }

  .flashcard {
    background: ${palette.card};
    border: 1px solid ${palette.border};
    border-radius: 10px;
    padding: 24px 20px;
    cursor: pointer;
    transition: all 0.25s ease;
    text-align: center;
    min-height: 140px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    user-select: none;
  }

  .flashcard:hover {
    border-color: ${palette.gold}66;
    transform: translateY(-2px);
    box-shadow: 0 8px 24px ${palette.gold}11;
  }

  .flashcard.flipped {
    border-color: ${palette.jade}55;
    background: linear-gradient(135deg, ${palette.card}, #0e1a12);
  }

  .flashcard .hanzi {
    font-family: 'Noto Serif SC', serif;
    font-size: 36px;
    color: ${palette.gold};
    display: block;
    margin-bottom: 8px;
  }

  .flashcard.flipped .hanzi { color: ${palette.jade}; }

  .flashcard .pinyin {
    font-family: 'DM Mono', monospace;
    font-size: 12px;
    color: ${palette.muted};
    margin-bottom: 4px;
  }

  .flashcard .meaning {
    font-size: 15px;
    color: ${palette.jade};
    font-style: italic;
    display: none;
  }

  .flashcard.flipped .meaning { display: block; }

  .flip-hint {
    font-family: 'DM Mono', monospace;
    font-size: 9px;
    color: ${palette.border};
    letter-spacing: 0.1em;
    margin-top: 10px;
    text-transform: uppercase;
  }

  .task-item {
    display: flex;
    gap: 14px;
    align-items: flex-start;
    padding: 18px 0;
    border-bottom: 1px solid ${palette.border}66;
  }

  .task-item:last-child { border-bottom: none; }

  .task-icon { font-size: 16px; min-width: 24px; padding-top: 2px; }

  .task-text { font-size: 15px; color: ${palette.ink}; line-height: 1.5; }
  .task-text strong { color: ${palette.text}; display: block; margin-bottom: 4px; }
  .task-text small { color: ${palette.muted}; font-size: 13px; font-style: italic; display: block; margin-top: 4px; }

  .app-card {
    border: 1px solid ${palette.border};
    border-radius: 10px;
    padding: 20px;
    background: #0d0d16;
    transition: border-color 0.2s;
    margin-bottom: 10px;
  }

  .app-card:last-child { margin-bottom: 0; }
  .app-card:hover { border-color: ${palette.gold}44; }

  .app-card .app-icon { font-size: 22px; margin-bottom: 8px; display: block; }

  .app-card h4 {
    font-family: 'DM Mono', monospace;
    font-size: 13px;
    color: ${palette.goldLight};
    margin-bottom: 6px;
    letter-spacing: 0.05em;
  }

  .app-card p { font-size: 13px; color: ${palette.muted}; line-height: 1.5; }

  .vocab-list { display: flex; flex-wrap: wrap; gap: 8px; }

  .vocab-chip {
    background: #0d0d16;
    border: 1px solid ${palette.border};
    border-radius: 6px;
    padding: 6px 12px;
    font-family: 'DM Mono', monospace;
    font-size: 12px;
    color: ${palette.muted};
    transition: all 0.2s;
    cursor: default;
  }

  .vocab-chip:hover { border-color: ${palette.gold}55; color: ${palette.gold}; }

  .warning-box {
    background: #1a150a;
    border: 1px solid ${palette.gold}44;
    border-radius: 8px;
    padding: 16px 20px;
    font-size: 14px;
    color: ${palette.ink};
    line-height: 1.7;
    margin-top: 14px;
  }

  .warning-box strong { color: ${palette.goldLight}; }

  .step-tag {
    display: inline-block;
    font-family: 'DM Mono', monospace;
    font-size: 11px;
    color: ${palette.gold};
    background: ${palette.gold}11;
    border-radius: 4px;
    padding: 2px 8px;
    margin: 2px 4px 2px 0;
  }
`;

const toneData = [
  { syl: "TOU", t1: "tōu", t2: "tóu", t3: "tǒu", t4: "tòu", ref: "头 = cabeza (t2)" },
  { syl: "DE",  t1: "dē",  t2: "dé",  t3: "dě",  t4: "dè",  ref: "的 = partícula (t4)" },
  { syl: "PA",  t1: "pā",  t2: "pá",  t3: "pǎ",  t4: "pà",  ref: "怕 = miedo (t4)" },
  { syl: "BAO", t1: "bāo", t2: "báo", t3: "bǎo", t4: "bào", ref: "报 = periódico (t4)" },
  { syl: "PAI", t1: "pāi", t2: "pái", t3: "pǎi", t4: "pài", ref: "拍 = aplaudir (t1)" },
  { syl: "BEI", t1: "bēi", t2: "béi", t3: "běi", t4: "bèi", ref: "北 = norte (t3)" },
  { syl: "BU",  t1: "bū",  t2: "bú",  t3: "bǔ",  t4: "bù",  ref: "不 = no (t4)" },
  { syl: "PI",  t1: "pī",  t2: "pí",  t3: "pǐ",  t4: "pì",  ref: "皮 = piel (t2)" },
];

const flashcards = [
  { hanzi: "便宜", pinyin: "pián yì",  meaning: "Barato" },
  { hanzi: "衣服", pinyin: "yī fu",    meaning: "Ropa" },
  { hanzi: "礼物", pinyin: "lǐ wù",   meaning: "Regalo" },
  { hanzi: "体育", pinyin: "tǐ yù",   meaning: "Deporte" },
  { hanzi: "愉快", pinyin: "yú kuài", meaning: "Felicidad" },
  { hanzi: "跳舞", pinyin: "tiào wǔ", meaning: "Bailar" },
  { hanzi: "翻译", pinyin: "fān yì",  meaning: "Traducir" },
  { hanzi: "害怕", pinyin: "hài pà",  meaning: "Tener miedo" },
  { hanzi: "后面", pinyin: "hòu miàn",meaning: "Después / Detrás" },
  { hanzi: "回答", pinyin: "huí dá",  meaning: "Respuesta" },
];

const strokeRules = [
  {
    title: "Horizontal antes que Vertical",
    desc: "Siempre trazas de izquierda a derecha, y el trazo horizontal va primero. El ejemplo perfecto es el número 10 en chino.",
    demo: { char: "十", label: "shí — 10" },
    steps: ["① Horizontal —", "② Vertical |", "③ Resultado +"],
  },
  {
    title: "Centro antes que los Lados",
    desc: "Cuando un carácter tiene estructura simétrica, primero dibujas lo del centro y luego cierras con los lados. Como el carácter de árbol 木.",
    demo: { char: "木", label: "mù — árbol" },
    steps: ["① Centro |", "② Horizontal —", "③ Lados \\ /"],
  },
  {
    title: "Cerrar el Marco al Final",
    desc: "Si el carácter tiene una caja exterior, la cierras al final, después de poner todo lo que va adentro. El ejemplo clásico es 国.",
    demo: { char: "国", label: "guó — país" },
    steps: ["① Marco □", "② Contenido 玉", "③ Cerrar base ─"],
  },
];

export default function App() {
  const [flipped, setFlipped] = useState({});
  const toggle = (i) => setFlipped(prev => ({ ...prev, [i]: !prev[i] }));

  return (
    <>
      <style>{styles}</style>
      <div className="dashboard">

        {/* HEADER */}
        <div className="header">
          <div className="header-eyebrow">Sinología · Clase Magistral · Sesión Activa</div>
          <h1>汉语 <span>学习</span> Dashboard</h1>
          <p className="header-sub">De tus notas de cuaderno a un sistema de estudio de verdad</p>
        </div>

        {/* ── 01: LABORATORIO FONÉTICO ── */}
        <div className="section">
          <div className="section-label">
            <span className="num">01</span>
            <h2>Laboratorio Fonético</h2>
            <span className="icon">🔊</span>
          </div>
          <div className="divider" />

          <div className="card card-gold">
            <h3>⚡ La Regla de Oro que nadie te dice</h3>
            <div className="rule-box">
              La <strong>H</strong> en chino no es muda. Se pronuncia exactamente como nuestra <strong>J</strong> castellana — fuerte, gutural, desde la garganta. Cuando veas "hàn yǔ", lo pronuncias <strong>"jan yú"</strong>. Sin excepciones.
            </div>
            <div className="rule-box">
              La <strong>X</strong> suena como nuestra <strong>S</strong> suave. Y la <strong>Q</strong> suena como <strong>"ch"</strong> pero con los labios más extendidos, como si sonrieras mientras la pronuncias.
            </div>
          </div>

          <div className="card card-gold">
            <h3>🎯 El Caso Especial de la Ü</h3>
            <div className="rule-box">
              La <strong>Ü</strong> tiene dos caras dependiendo de dónde aparezca:<br />
              — Con <strong>Y delante</strong> → se convierte en <strong>yǔ</strong> (idioma / lluvia)<br />
              — Sola o después de consonante → labios en O, sonido en I — como la <strong>ü</strong> francesa<br /><br />
              Del cuaderno: <strong>鱼 yú = Pez</strong> (mismo sonido base, tono diferente)
            </div>
          </div>

          <div className="card">
            <h3>📊 Decodificador de los 4 Tonos</h3>
            <p style={{ fontSize: 13, color: palette.muted, marginBottom: 16, fontStyle: 'italic' }}>
              La misma sílaba, 4 tonos, 4 significados distintos. Toca cualquier fila.
            </p>
            <div style={{ overflowX: 'auto' }}>
              <table className="tone-table">
                <thead>
                  <tr>
                    <th>Sílaba</th>
                    <th><span className="tone-num">1</span>Plano ā</th>
                    <th><span className="tone-num">2</span>Sube á</th>
                    <th><span className="tone-num">3</span>Baja-sube ǎ</th>
                    <th><span className="tone-num">4</span>Cae à</th>
                    <th>Ejemplo real</th>
                  </tr>
                </thead>
                <tbody>
                  {toneData.map((row, i) => (
                    <tr key={i}>
                      <td style={{ fontFamily: 'DM Mono, monospace', color: palette.gold, fontSize: 12 }}>{row.syl}</td>
                      <td><span className="tone-badge">{row.t1}</span></td>
                      <td><span className="tone-badge">{row.t2}</span></td>
                      <td><span className="tone-badge">{row.t3}</span></td>
                      <td><span className="tone-badge">{row.t4}</span></td>
                      <td style={{ color: palette.muted, fontSize: 12, fontStyle: 'italic' }}>{row.ref}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* ── 02: ESTUDIO DEL ARQUITECTO ── */}
        <div className="section">
          <div className="section-label">
            <span className="num">02</span>
            <h2>El Estudio del Arquitecto</h2>
            <span className="icon">🖌️</span>
          </div>
          <div className="divider" />

          <div className="card">
            <h3>📐 Las 3 Reglas de Oro de la Caligrafía China</h3>
            <p style={{ fontSize: 14, color: palette.muted, marginBottom: 20, fontStyle: 'italic', lineHeight: 1.6 }}>
              Los trazos no son decorativos — son el código fuente del carácter. Si los haces en orden equivocado, el equilibrio visual se rompe.
            </p>
            {strokeRules.map((rule, i) => (
              <div key={i} className="stroke-rule">
                <div className="stroke-num">R{String(i + 1).padStart(2, '0')}</div>
                <div className="stroke-content">
                  <h4>{rule.title}</h4>
                  <p>{rule.desc}</p>
                  <div className="hanzi-demo">
                    <span className="hanzi-char">{rule.demo.char}</span>
                    <div>
                      <div className="hanzi-label">{rule.demo.label}</div>
                      <div style={{ marginTop: 6 }}>
                        {rule.steps.map((s, j) => (
                          <span key={j} className="step-tag">{s}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="card card-gold" style={{ marginTop: 16 }}>
            <h3>✍️ Corrección de Proporciones</h3>
            <div className="grid-2">
              {[
                { char: "你 (nǐ — Tú)", tip: "El radical 亻(persona) debe ocupar solo 1/3 del ancho. El error más frecuente es hacerlo demasiado grande y aplastar el lado derecho." },
                { char: "太 (tài — Muy)", tip: "Idéntico a 大 pero con un punto abajo a la derecha, ligeramente separado. El punto es parte del carácter, no un accidente." },
                { char: "不 (bù — No)", tip: "Cuatro trazos en orden exacto. El trazo final cae en diagonal hacia abajo-derecha. No lo hagas recto." },
                { char: "国 (guó — País)", tip: "La caja exterior se cierra hasta el final. Primero pon 玉 adentro, luego traza la línea inferior." },
              ].map((item, i) => (
                <div key={i} className="rule-box">
                  <strong>{item.char}</strong><br />
                  {item.tip}
                </div>
              ))}
            </div>
            <div className="warning-box">
              <strong>🔧 App recomendada:</strong> Hanzi Guide — muestra los caracteres con animaciones interactivas. Horizontal, luego vertical. Exactamente lo que anotaste en clase.
            </div>
          </div>
        </div>

        {/* ── 03: BRÚJULA CULTURAL ── */}
        <div className="section">
          <div className="section-label">
            <span className="num">03</span>
            <h2>Brújula Cultural & Semántica</h2>
            <span className="icon">⛩️</span>
          </div>
          <div className="divider" />

          <div className="mianzi-banner">
            <span className="tag">Concepto Crítico · Alta Sensibilidad Cultural</span>
            <h3>面子 Miànzi — El Concepto de "Cara"</h3>
            <p>
              En China, la reputación pública no es ego — es moneda social. Cuando alguien "pierde la cara" (diū miànzi), no es vergüenza momentánea: es daño real a su posición en la comunidad. Hacerle un comentario negativo a un chino en público, aunque tengas razón, es un error grave. Ellos sienten que pierden algo que no se recupera fácil.
            </p>
            <p style={{ marginTop: 12, fontSize: 14, color: palette.muted, fontStyle: 'italic' }}>
              Del cuaderno: "En China esto es muy arraigado. Significa no humillar al chino en público."
            </p>
          </div>

          <div className="grid-2">
            <div className="card card-red">
              <h3>🌏 ¿Por qué China es el "País del Medio"?</h3>
              <p style={{ fontSize: 15, lineHeight: 1.8, color: palette.ink }}>
                <strong style={{ fontFamily: 'Noto Serif SC', fontSize: 24, color: palette.gold, display: 'block', marginBottom: 10 }}>中国 Zhōngguó</strong>
                <strong style={{ color: palette.goldLight }}>中 (zhōng)</strong> = centro / medio<br />
                <strong style={{ color: palette.goldLight }}>国 (guó)</strong> = país / nación<br /><br />
                Los chinos antiguos creían que estaban en el centro del mundo civilizado. No es arrogancia — es cosmología milenaria.
              </p>
            </div>
            <div className="card card-jade">
              <h3>📖 Frases de clase que vale guardar</h3>
              {[
                { zh: "快一点", py: "Kuài yī diǎn", es: "¡Muévase / Más rápido!" },
                { zh: "后面",   py: "Hòu miàn",     es: "Después / Detrás" },
                { zh: "汉语",   py: "Hàn yǔ",       es: "Idioma chino (mandarín)" },
                { zh: "回答",   py: "Huí dá",       es: "Responder / Respuesta" },
              ].map((f, i) => (
                <div key={i} style={{
                  display: 'flex', gap: 10, alignItems: 'center',
                  padding: '10px 0',
                  borderBottom: i < 3 ? `1px solid ${palette.border}55` : 'none'
                }}>
                  <span style={{ fontFamily: 'Noto Serif SC', fontSize: 20, color: palette.jade, minWidth: 52 }}>{f.zh}</span>
                  <span style={{ fontFamily: 'DM Mono, monospace', fontSize: 11, color: palette.muted }}>{f.py}</span>
                  <span style={{ fontSize: 13, color: palette.ink, marginLeft: 'auto' }}>{f.es}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── 04: FLASHCARDS ── */}
        <div className="section">
          <div className="section-label">
            <span className="num">04</span>
            <h2>Diccionario Interactivo</h2>
            <span className="icon">🃏</span>
          </div>
          <div className="divider" />
          <p style={{ fontSize: 14, color: palette.muted, marginBottom: 20, fontStyle: 'italic' }}>
            Toca cada tarjeta para revelar la traducción. Entrena sin mirar el cuaderno.
          </p>
          <div className="flashcard-grid">
            {flashcards.map((card, i) => (
              <div key={i} className={`flashcard ${flipped[i] ? 'flipped' : ''}`} onClick={() => toggle(i)}>
                <span className="hanzi">{card.hanzi}</span>
                <div className="pinyin">{card.pinyin}</div>
                <div className="meaning">{card.meaning}</div>
                <div className="flip-hint">{flipped[i] ? '✓ visto' : 'tap para revelar'}</div>
              </div>
            ))}
          </div>

          <div className="card card-gold" style={{ marginTop: 24 }}>
            <h3>🧩 Partículas Clave — Los Atajos del Mandarín</h3>
            <div className="grid-2">
              <div>
                <p style={{ fontSize: 13, color: palette.muted, marginBottom: 12 }}>
                  <strong style={{ color: palette.goldLight }}>吗 (ma)</strong> — Para hacer cualquier pregunta simple. Al final de la oración, punto.
                </p>
                <div className="rule-box">
                  Oración normal → <strong>你好</strong> (Hola)<br />
                  + Ma al final → <strong>你好吗？</strong> (¿Cómo estás?)<br />
                  Sin cambiar nada más. Solo añadir 吗.
                </div>
              </div>
              <div>
                <p style={{ fontSize: 13, color: palette.muted, marginBottom: 12 }}>
                  <strong style={{ color: palette.goldLight }}>太 (tài)</strong> — "Muy / demasiado". Va antes del adjetivo.
                </p>
                <div className="rule-box">
                  <strong>太贵</strong> (tài guì) = Muy caro<br />
                  <strong>太好了</strong> (tài hǎo le) = ¡Qué bueno!<br />
                  <strong>太热</strong> (tài rè) = Muy caliente
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── 05: CENTRO DE TAREAS ── */}
        <div className="section">
          <div className="section-label">
            <span className="num">05</span>
            <h2>Centro de Tareas & Recursos</h2>
            <span className="icon">📋</span>
          </div>
          <div className="divider" />

          <div className="grid-2">
            <div className="card card-red">
              <h3>📌 Pendientes de la Clase</h3>
              {[
                {
                  dot: "🔴",
                  title: "Tarea principal — Trazos del PDF",
                  desc: "Escribir los trazos del libro en PDF para aprenderme los 11 caracteres. Página a página, con orden de trazos correcto.",
                  note: "Prioridad: Alta · Esta semana"
                },
                {
                  dot: "🟡",
                  title: "Investigar: Machismo en Chino",
                  desc: 'Buscar el término "丢面子" (diū miànzi) y cómo se relaciona con la cultura del trabajo y el género.',
                  note: "Prioridad: Media · Para enriquecer contexto"
                },
                {
                  dot: "🟡",
                  title: "Repasar: Nombres de compañeros",
                  desc: "Húdié, Yīmín, Yīhàn, Yībān, Wǔfàn, Nǚtái, Wèidào, Yùdào, Yùbào, Yǔyīn",
                  note: "Del repaso de la profe Mùróng"
                },
              ].map((t, i) => (
                <div key={i} className="task-item">
                  <div className="task-icon">{t.dot}</div>
                  <div className="task-text">
                    <strong>{t.title}</strong>
                    {t.desc}
                    <small>{t.note}</small>
                  </div>
                </div>
              ))}
            </div>

            <div className="card">
              <h3>📱 Biblioteca de Apps Recomendadas</h3>
              {[
                { icon: "✍️", name: "Hanzi Guide", desc: "Muestra los caracteres con animación de trazos interactiva. Horizontal, vertical, centro, lados — exactamente lo de clase." },
                { icon: "📖", name: "Pleco", desc: "El diccionario chino más completo que existe. Audio, trazos, ejemplos en contexto. Úsalo para verificar todo lo del cuaderno." },
                { icon: "🖊️", name: "Skritter", desc: "App de caligrafía con corrección en tiempo real. Dibuja el carácter y te dice si el trazo fue correcto. Ideal para la tarea del PDF." },
              ].map((app, i) => (
                <div key={i} className="app-card">
                  <span className="app-icon">{app.icon}</span>
                  <h4>{app.name}</h4>
                  <p>{app.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="card" style={{ marginTop: 16 }}>
            <h3>🗂️ Todo el Vocabulario Capturado en Clase</h3>
            <div className="vocab-list">
              {[
                "便宜 pián yì","翻译 fān yì","衣服 yī fu","跳舞 tiào wǔ","五 wǔ",
                "礼物 lǐ wù","体育 tǐ yù","鱼 yú","愉快 yú kuài","汉语 hàn yǔ",
                "害怕 hài pà","后面 hòu miàn","回答 huí dá","你 nǐ","不 bù","太 tài",
                "国 guó","十 shí","快一点 kuài yī diǎn",
              ].map((v, i) => (
                <span key={i} className="vocab-chip">{v}</span>
              ))}
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <div style={{
          textAlign: 'center', paddingTop: 40,
          borderTop: `1px solid ${palette.border}`,
          color: palette.muted, fontSize: 12,
          fontFamily: 'DM Mono, monospace', letterSpacing: '0.1em'
        }}>
          <div style={{ color: palette.gold, fontSize: 28, marginBottom: 10 }}>中</div>
          SESIÓN · {new Date().toLocaleDateString('es-CO', {
            weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
          }).toUpperCase()}
        </div>

      </div>
    </>
  );
}
