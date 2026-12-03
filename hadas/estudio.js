// Plan de estudio de diciembre para «Mi Mundo Mágico».
// Cada día: un tema (consonante y/o números del 10 en adelante, sumas, restas) con pasos que la voz le explica.

const hashTxt = s => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };

// Consonantes en el orden en que se enseñan
export const LETRAS_PLAN = {
  M: { sonido: 'mmm, como cuando algo está muy rico', palabras: [['mamá', '👩'], ['mono', '🐒'], ['mano', '✋'], ['manzana', '🍎'], ['miel', '🍯'], ['moto', '🏍️']] },
  P: { sonido: 'ppp, como una burbujita que explota', palabras: [['papá', '👨'], ['pato', '🦆'], ['pera', '🍐'], ['perro', '🐶'], ['pan', '🍞'], ['pez', '🐟']] },
  S: { sonido: 'sss, como una serpiente', palabras: [['sol', '☀️'], ['sapo', '🐸'], ['silla', '🪑'], ['sopa', '🍲'], ['sandía', '🍉'], ['serpiente', '🐍']] },
  L: { sonido: 'lll, con la lengua arriba', palabras: [['luna', '🌙'], ['león', '🦁'], ['limón', '🍋'], ['lápiz', '✏️'], ['loro', '🦜'], ['leche', '🥛']] },
  T: { sonido: 'ttt, como un relojito', palabras: [['tomate', '🍅'], ['tortuga', '🐢'], ['taza', '☕'], ['tigre', '🐯'], ['tren', '🚂'], ['teléfono', '📞']] },
  N: { sonido: 'nnn, por la nariz', palabras: [['nube', '☁️'], ['nariz', '👃'], ['naranja', '🍊'], ['nido', '🪺'], ['nieve', '❄️'], ['niña', '👧']] },
  D: { sonido: 'ddd, con la lengua en los dientes', palabras: [['dado', '🎲'], ['dedo', '☝️'], ['delfín', '🐬'], ['dinosaurio', '🦕'], ['diente', '🦷'], ['dulce', '🍬']] },
  B: { sonido: 'bbb, con los labios juntos', palabras: [['barco', '⛵'], ['bebé', '👶'], ['bota', '👢'], ['búho', '🦉'], ['ballena', '🐋'], ['banano', '🍌']] },
};
const silabas = l => ['a', 'e', 'i', 'o', 'u'].map(v => l.toLowerCase() + v);

// El mes: letra = consonante del día (o letras de repaso), mate = qué números
// paso: 1 = la conoce por primera vez, 2 = la practica; tipo: normal | repaso | suave | fiesta
const D = (letra, paso, mate, tipo = 'normal', extra = {}) => ({ letra, paso, mate, tipo, ...extra });
const NUM = (desde, hasta) => ({ t: 'numero', desde, hasta });
const SUMA = hasta => ({ t: 'suma', hasta });
const RESTA = hasta => ({ t: 'resta', hasta });
export const PLAN_DICIEMBRE = [
  /* 1 mar */ D('M', 1, NUM(10, 12)),
  /* 2 mié */ D('M', 2, SUMA(5)),
  /* 3 jue */ D('P', 1, NUM(13, 15)),
  /* 4 vie */ D('P', 2, RESTA(5)),
  /* 5 sáb */ D(['M', 'P'], 0, NUM(10, 15), 'repaso'),
  /* 6 dom */ D(['M', 'P'], 0, NUM(10, 15), 'suave'),
  /* 7 lun */ D('S', 1, NUM(10, 15)),
  /* 8 mar */ D('S', 2, SUMA(7)),
  /* 9 mié */ D('L', 1, NUM(16, 20)),
  /* 10 jue */ D('L', 2, RESTA(7)),
  /* 11 vie */ D(['M', 'P', 'S', 'L'], 0, SUMA(7), 'repaso'),
  /* 12 sáb */ D(['S', 'L'], 0, NUM(10, 20), 'repaso'),
  /* 13 dom */ D(['M', 'P', 'S', 'L'], 0, NUM(10, 20), 'suave'),
  /* 14 lun */ D('T', 1, NUM(10, 20)),
  /* 15 mar */ D('T', 2, SUMA(10)),
  /* 16 mié */ D('N', 1, NUM(20, 25)),
  /* 17 jue */ D('N', 2, RESTA(10)),
  /* 18 vie */ D(['T', 'N'], 0, SUMA(10), 'repaso'),
  /* 19 sáb */ D(['M', 'P', 'S', 'L', 'T', 'N'], 0, NUM(10, 25), 'repaso'),
  /* 20 dom */ D(['T', 'N'], 0, NUM(10, 25), 'suave'),
  /* 21 lun */ D('D', 1, NUM(25, 30)),
  /* 22 mar */ D('D', 2, SUMA(10)),
  /* 23 mié */ D(['M', 'P', 'S', 'L', 'T', 'N', 'D'], 0, RESTA(10), 'repaso'),
  /* 24 jue */ D(['M', 'P', 'S', 'L', 'T', 'N', 'D'], 0, SUMA(10), 'fiesta', { fiesta: 'nochebuena' }),
  /* 25 vie */ D(['M', 'P', 'S', 'L', 'T', 'N', 'D'], 0, NUM(10, 20), 'fiesta', { fiesta: 'navidad' }),
  /* 26 sáb */ D(['M', 'P', 'S', 'L', 'T', 'N', 'D'], 0, NUM(10, 30), 'suave'),
  /* 27 dom */ D(['M', 'P', 'S', 'L', 'T', 'N', 'D'], 0, SUMA(10), 'suave'),
  /* 28 lun */ D('B', 1, NUM(10, 30)),
  /* 29 mar */ D('B', 2, RESTA(10)),
  /* 30 mié */ D(['M', 'P', 'S', 'L', 'T', 'N', 'D', 'B'], 0, SUMA(10), 'repaso'),
  /* 31 jue */ D(['M', 'P', 'S', 'L', 'T', 'N', 'D', 'B'], 0, NUM(10, 30), 'fiesta', { fiesta: 'fin' }),
];

// Fuera de diciembre se repiten los días normales y de repaso (hasta que se haga el plan del mes siguiente)
const REPETIBLES = PLAN_DICIEMBRE.filter(d => d.tipo === 'normal' || d.tipo === 'repaso');

function planDe(f) {
  const [, mes, dia] = f.split('-').map(Number);
  if (mes === 12) return PLAN_DICIEMBRE[dia - 1];
  const n = Math.floor(new Date(f + 'T12:00:00') / 864e5);
  return REPETIBLES[n % REPETIBLES.length];
}

const numeroDel = (f, desde, hasta, extra = '') => desde + hashTxt(f + extra) % (hasta - desde + 1);
function cuenta(f, hasta, resta, extra = '') {
  const tot = 3 + hashTxt(f + 'c' + extra) % (hasta - 2); // 3..hasta
  const b = 1 + hashTxt(f + 'b' + extra) % (tot - 1);       // 1..tot-1
  return resta ? { a: tot, b, r: tot - b } : { a: tot - b, b, r: tot };
}
const listaY = l => l.length > 1 ? l.slice(0, -1).join(', ') + ' y ' + l.at(-1) : l[0];

// Pasos de matemáticas del día
function pasosMate(f, m) {
  if (m.t === 'numero') {
    const n = numeroDel(f, m.desde, m.hasta);
    return [
      { emoji: '🔢', texto: `Cuenta ${n} cositas: juguetes, cucharas o piedritas. Ponlas en fila y cuéntalas con el dedo.` },
      { emoji: '✏️', texto: `En tu cuaderno escribe el número ${n}, tres veces. ${n} se escribe con un ${Math.floor(n / 10)} y un ${n % 10}.` },
    ];
  }
  const c = cuenta(f, m.hasta, m.t === 'resta'), c2 = cuenta(f, m.hasta, m.t === 'resta', 'x');
  if (m.t === 'suma') return [
    { emoji: '➕', texto: `Pon ${c.a} juguetes en la mesa. Ahora pon ${c.b} más. ¿Cuántos hay en total? Cuéntalos.` },
    { emoji: '✏️', texto: `Escribe en tu cuaderno: ${c2.a} más ${c2.b}. Dibuja palitos para contar y escribe cuánto da.` },
  ];
  return [
    { emoji: '➖', texto: `Pon ${c.a} juguetes en la mesa. Ahora quita ${c.b}. ¿Cuántos quedan? Cuéntalos.` },
    { emoji: '✏️', texto: `Escribe en tu cuaderno: ${c2.a} menos ${c2.b}. Dibuja ${c2.a} palitos, tacha ${c2.b} y cuenta los que quedan.` },
  ];
}

function textoMate(f, m) {
  if (m.t === 'numero') return `números del ${m.desde} al ${m.hasta}`;
  return m.t === 'suma' ? `sumas hasta ${m.hasta}` : `restas hasta ${m.hasta}`;
}

// Tema completo de un día: lo que ve y escucha la niña
export function temaDel(f) {
  const p = planDe(f);
  const letras = Array.isArray(p.letra) ? p.letra : [p.letra];
  const l = letras[0], L = LETRAS_PLAN[l];
  const pal = L.palabras, i = hashTxt(f) % pal.length;
  const mate = pasosMate(f, p.mate);
  let titulo, intro, pasos, simbolo;

  if (p.tipo === 'normal' && p.paso === 1) {
    simbolo = l; titulo = `La letra ${l}`;
    intro = `Hoy vamos a conocer la letra ${l}, de ${pal[0][0]}. Y también vamos a contar.`;
    pasos = [
      { emoji: '👂', texto: `Escucha: la letra ${l} suena ${L.sonido}. Repite conmigo: ${l.toLowerCase().repeat(3)}.` },
      { emoji: '☝️', texto: `Dibuja una ${l} grande en el aire con tu dedo. Después dibújala con el dedo en la espalda de alguien de tu familia.` },
      { emoji: '✏️', texto: `En tu cuaderno escribe la ${l} cinco veces, despacito y bonito.` },
      { emoji: '🔎', texto: `Busca en la casa algo que empiece con ${l}. Por ejemplo: ${pal[1][0]} o ${pal[2][0]}.` },
      ...mate,
    ];
  } else if (p.tipo === 'normal') {
    simbolo = l; titulo = `Sílabas con ${l}`;
    intro = `Hoy vamos a juntar la ${l} con las vocales.`;
    const s = silabas(l);
    pasos = [
      { emoji: '🗣️', texto: `Di las sílabas en voz alta: ${s.join(', ')}.` },
      { emoji: '✏️', texto: `En tu cuaderno escribe: ${s.join(', ')}. Una debajo de la otra.` },
      { emoji: pal[i][1], texto: `Haz un dibujo de algo que empiece con ${l}, por ejemplo ${pal[i][0]}, y escribe una ${l} grande al lado.` },
      ...mate,
    ];
  } else if (p.tipo === 'repaso') {
    simbolo = letras.length > 3 ? '🔤' : letras.join(' ');
    titulo = `Repaso: ${letras.join(', ')}`;
    intro = `Hoy vamos a repasar las letras ${listaY(letras)}. ¡Ya te las sabes!`;
    const otra = letras[hashTxt(f + 'o') % letras.length], P2 = LETRAS_PLAN[otra].palabras;
    pasos = [
      { emoji: '✏️', texto: `En tu cuaderno escribe las letras ${listaY(letras)}. Una vez cada una.` },
      { emoji: '🗣️', texto: `Di una palabra que empiece con cada letra. Por ejemplo: ${letras.slice(0, 4).map(x => LETRAS_PLAN[x].palabras[0][0]).join(', ')}.` },
      { emoji: P2[i][1], texto: `Adivina: ¿con qué letra empieza ${P2[i][0]}? Escríbela en el cuaderno.` },
      ...mate,
    ];
  } else if (p.tipo === 'suave') {
    const n = p.mate.t === 'numero' ? numeroDel(f, p.mate.desde, p.mate.hasta) : 10 + hashTxt(f) % 6;
    simbolo = '🌈'; titulo = 'Estudio suave';
    intro = `Hoy es un día tranquilo. Solo dos cositas y a jugar.`;
    pasos = [
      { emoji: '🧸', texto: `Juntos con alguien de tu familia: busquen ${n} juguetes y cuéntenlos en voz alta.` },
      { emoji: '🎨', texto: `Pinta un dibujo libre y escribe una letra que te guste.` },
    ];
  } else {
    const c = cuenta(f, 10, false);
    simbolo = p.fiesta === 'fin' ? '🎉' : '🎄';
    if (p.fiesta === 'nochebuena') {
      titulo = 'Estudio de Nochebuena';
      intro = '¡Hoy es Nochebuena! Vamos a estudiar jugando.';
      pasos = [
        { emoji: '🎄', texto: 'Cuenta las bolitas o luces del árbol de navidad. ¿Cuántas hay?' },
        { emoji: '🎁', texto: `Con dibujos de regalitos: dibuja ${c.a} regalos y luego ${c.b} más. ¿Cuántos son en total?` },
      ];
    } else if (p.fiesta === 'navidad') {
      titulo = 'Estudio de Navidad';
      intro = '¡Feliz Navidad! Hoy el estudio es cortito.';
      pasos = [
        { emoji: '⭐', texto: 'Dibuja una estrella de navidad y escribe tu nombre debajo, con ayuda.' },
        { emoji: '🔢', texto: 'Cuenta tus regalos o juguetes nuevos en voz alta.' },
      ];
    } else {
      titulo = '¡Gran repaso del año!';
      intro = '¡Último día del año! Mira todo lo que aprendiste en diciembre.';
      pasos = [
        { emoji: '🔤', texto: `Escribe en tu cuaderno todas las letras que aprendiste: ${listaY(letras)}.` },
        { emoji: '🔢', texto: 'Cuenta hasta 30 en voz alta, despacito. Si te equivocas, empiezas otra vez.' },
        { emoji: '🎉', texto: 'Dale un abrazo a tu familia: ¡aprendiste muchísimo este mes!' },
      ];
    }
  }
  return {
    fecha: f, tipo: p.tipo, letras, mate: p.mate, simbolo, titulo,
    corto: `${titulo}${p.tipo === 'normal' || p.tipo === 'repaso' ? ' · ' + textoMate(f, p.mate) : ''}`,
    intro, pasos,
  };
}

// ---------------- Preguntas del juego según el tema del día ----------------
const azar = a => a[Math.floor(Math.random() * a.length)];
const mezclar = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const TODAS = Object.keys(LETRAS_PLAN);
const COSAS = [['🍎', 'manzanas'], ['⭐', 'estrellas'], ['🎈', 'globos'], ['🐟', 'pececitos'], ['🌸', 'flores'], ['🍓', 'fresas']];
const tres = (bien, pool) => mezclar([bien, ...mezclar(pool.filter(x => x !== bien)).slice(0, 2)]);
const numsCerca = (n, min, max) => { const s = new Set(); for (let d = -3; d <= 3; d++) if (d && n + d >= min && n + d <= max) s.add(n + d); return [...s]; };
const enFilas = (emo, n) => Array.from({ length: Math.ceil(n / 5) }, (_, i) => emo.repeat(Math.min(5, n - i * 5))).join('<br>');

export function preguntaDelTema(tema) {
  const letras = tema.letras, m = tema.mate;
  const otras = TODAS.filter(x => !letras.includes(x));
  const tiposL = ['letra', 'silaba', 'inicial'], tiposM = m.t === 'numero' ? ['numero', 'contar'] : [m.t, m.t, 'numero'];
  const tipo = azar(Math.random() < 0.5 ? tiposL : tiposM);
  const l = azar(letras);
  const poolLetras = [...letras, ...otras];

  if (tipo === 'letra') {
    const w = azar(LETRAS_PLAN[l].palabras);
    const ops = tres(l, poolLetras.length >= 3 ? poolLetras : TODAS);
    return { voz: `Toca la letra ${l}. ${l} de ${w[0]}.`, muestra: w[1], ops: ops.map(x => ({ v: x, html: x })), bien: l, decirBien: `¡Sí! ${l} de ${w[0]}.` };
  }
  if (tipo === 'silaba') {
    const s = azar(silabas(l));
    const ops = tres(s, [...silabas(l), ...silabas(azar(TODAS.filter(x => x !== l)))]);
    return { voz: `Toca la sílaba ${s}.`, muestra: '', ops: ops.map(x => ({ v: x, html: `<span style="font-size:38px">${x}</span>` })), bien: s, decirBien: `¡Sí! Esa dice ${s}.` };
  }
  if (tipo === 'inicial') {
    const w = azar(LETRAS_PLAN[l].palabras);
    const ops = tres(l, poolLetras.length >= 3 ? poolLetras : TODAS);
    return { voz: `¿Con qué letra empieza ${w[0]}?`, muestra: w[1], ops: ops.map(x => ({ v: x, html: x })), bien: l, decirBien: `¡Sí! ${w[0]} empieza con ${l}.` };
  }
  const min = m.t === 'numero' ? m.desde : 10, max = m.t === 'numero' ? m.hasta : 20;
  if (tipo === 'numero') {
    const n = min + Math.floor(Math.random() * (max - min + 1));
    const ops = tres(n, numsCerca(n, Math.min(min, 10), Math.max(max, 12)));
    return { voz: `Toca el número ${n}.`, muestra: '', ops: ops.map(x => ({ v: x, html: `<span style="font-size:42px">${x}</span>` })), bien: n, decirBien: `¡Sí! Ese es el ${n}.` };
  }
  if (tipo === 'contar') {
    const n = Math.max(10, min) + Math.floor(Math.random() * (Math.min(max, 20) - Math.max(10, min) + 1));
    const c = azar(COSAS);
    const ops = tres(n, numsCerca(n, 8, 22));
    return { voz: `¿Cuántas ${c[1]} hay? Cuéntalas con el dedo.`, muestra: `<div style="font-size:30px;line-height:1.25">${enFilas(c[0], n)}</div>`, ops: ops.map(x => ({ v: x, html: `<span style="font-size:42px">${x}</span>` })), bien: n, decirBien: `¡Sí! Hay ${n}.` };
  }
  // suma o resta con dibujitos
  const hasta = m.hasta || 10, c = azar(COSAS);
  const a = 2 + Math.floor(Math.random() * (hasta - 2)), b = 1 + Math.floor(Math.random() * (tipo === 'suma' ? hasta - a : a - 1) || 1);
  const r = tipo === 'suma' ? a + b : a - b;
  const ops = tres(r, numsCerca(r, 0, hasta + 2));
  const muestra = tipo === 'suma'
    ? `<div style="font-size:28px;line-height:1.3">${c[0].repeat(a)} ➕ ${c[0].repeat(b)}</div><div style="font-size:30px;font-weight:900">${a} + ${b}</div>`
    : `<div style="font-size:28px;line-height:1.3">${c[0].repeat(a - b)}<span style="opacity:.25">${c[0].repeat(b)}</span></div><div style="font-size:30px;font-weight:900">${a} − ${b}</div>`;
  const voz = tipo === 'suma' ? `¿Cuánto es ${a} más ${b}?` : `Tenías ${a} ${c[1]} y se fueron ${b}. ¿Cuántas quedan? ${a} menos ${b}.`;
  return { voz, muestra, ops: ops.map(x => ({ v: x, html: `<span style="font-size:42px">${x}</span>` })), bien: r, decirBien: `¡Sí! ${a} ${tipo === 'suma' ? 'más' : 'menos'} ${b} es ${r}.` };
}
