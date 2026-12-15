/* =========================================================
   Nutrihouse · app.js
   Índice:
   1. Utilidades
   2. Datos (alimentos, recetas, plan semanal)
   3. Catálogo de alimentos
   4. Recetas
   5. Calculadoras (IMC y calorías)
   6. Plan de alimentación
   7. Mi seguimiento (peso, agua, lista de compras)
   8. Descargas PDF
   9. Galería (zoom), carrusel "Nosotros" y menú móvil
   10. Contacto por WhatsApp
   ========================================================= */

const WHATSAPP = '51964856778';

/* ---------- 1. Utilidades ---------- */
const $ = s => document.querySelector(s);

const E = (tag, cls, html) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html != null) e.innerHTML = html;
  return e;
};

// localStorage seguro (no falla en modo privado)
const S = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};

function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.style.display = 'block';
  clearTimeout(t._t);
  t._t = setTimeout(() => (t.style.display = 'none'), 4000);
}

// Crea botones tipo pestaña dentro de "box"
function tabs(box, items, cb, first = 0) {
  box.innerHTML = '';
  items.forEach((x, i) => {
    const b = E('button', 'tab', x);
    b.setAttribute('aria-pressed', i === first);
    b.onclick = () => {
      [...box.children].forEach(c => c.setAttribute('aria-pressed', 'false'));
      b.setAttribute('aria-pressed', 'true');
      cb(x, i);
    };
    box.appendChild(b);
  });
}

// Botón "Reiniciar" que pide un segundo toque para confirmar
function confirmButton(btn, onConfirm) {
  btn.onclick = () => {
    if (btn.dataset.c !== '1') {
      btn.dataset.c = '1';
      btn.textContent = '¿Seguro? Toca otra vez';
      clearTimeout(btn._t);
      btn._t = setTimeout(() => { btn.dataset.c = ''; btn.textContent = 'Reiniciar'; }, 4000);
      return;
    }
    clearTimeout(btn._t);
    btn.dataset.c = '';
    btn.textContent = 'Reiniciar';
    onConfirm();
  };
}

/* ---------- 2. Datos ---------- */
// [nombre, kcal, proteína, carbohidratos, grasas] por 100 g
const ALIMENTOS = [
  ['Quinua cocida', 120, 4.4, 21, 1.9],
  ['Arroz blanco cocido', 130, 2.7, 28, .3],
  ['Camote cocido', 86, 1.6, 20, .1],
  ['Papa cocida', 87, 1.9, 20, .1],
  ['Lentejas cocidas', 116, 9, 20, .4],
  ['Frejol canario cocido', 120, 8, 21, .5],
  ['Pechuga de pollo cocida', 165, 31, 0, 3.6],
  ['Pescado blanco cocido', 120, 22, 0, 3],
  ['Huevo', 143, 13, 1.1, 9.5],
  ['Palta', 160, 2, 9, 15],
  ['Brócoli', 34, 2.8, 7, .4],
  ['Zanahoria', 41, .9, 10, .2],
  ['Plátano', 89, 1.1, 23, .3],
  ['Manzana', 52, .3, 14, .2],
  ['Naranja', 47, .9, 12, .1],
  ['Leche descremada', 35, 3.4, 5, .1],
  ['Maní', 567, 26, 16, 49]
];

// [nombre, tipo, ingredientes, preparación]
const RECETAS = [
  ['Quinua con verduras salteadas', 'Almuerzo', ['quinua', 'zanahoria', 'brócoli', 'cebolla', 'ajo'], 'Cocina 1 taza de quinua. Saltea en poco aceite cebolla, ajo, zanahoria y brócoli por 5 minutos. Mezcla y sazona con sal, pimienta y limón.'],
  ['Ceviche de pescado con camote', 'Almuerzo', ['pescado', 'limón', 'cebolla', 'camote', 'ají'], 'Corta 200 g de pescado en cubos, mezcla con jugo de 5 limones, cebolla en pluma, ají y sal. Sirve al momento con camote sancochado.'],
  ['Tortilla de claras y espinaca', 'Desayuno', ['huevo', 'espinaca', 'tomate', 'pan integral'], 'Bate 2 huevos y 2 claras con espinaca picada. Cocina en sartén antiadherente por ambos lados. Acompaña con tomate y pan integral.'],
  ['Avena con manzana y canela', 'Desayuno', ['avena', 'manzana', 'canela', 'leche'], 'Hierve 4 cucharadas de avena con leche y canela por 8 minutos. Agrega manzana en cubos al servir.'],
  ['Sopa de lentejas y verduras', 'Cena', ['lentejas', 'zapallo', 'zanahoria', 'cebolla', 'apio'], 'Sofríe cebolla, ajo y apio. Añade lentejas remojadas, zapallo, zanahoria y agua. Cocina 35 minutos.'],
  ['Pollo al horno con ensalada', 'Cena', ['pollo', 'limón', 'ajo', 'lechuga', 'tomate', 'pepino'], 'Marina la pechuga con limón, ajo y orégano. Hornea 25 minutos a 180 °C. Sirve con lechuga, tomate y pepino.'],
  ['Batido de plátano y avena', 'Snack', ['plátano', 'avena', 'leche', 'canela'], 'Licúa 1 plátano, 2 cucharadas de avena, 1 taza de leche y canela.'],
  ['Palta rellena de atún', 'Snack', ['palta', 'atún', 'limón', 'tomate'], 'Mezcla atún con limón y tomate picado. Rellena media palta y sirve.']
];

const OBJETIVOS = {
  'Bajar peso': 'Porciones moderadas de carbohidratos, mitad del plato de verduras, proteína magra en cada comida y cenas ligeras.',
  'Mantener': 'Plato equilibrado: mitad verduras, un cuarto proteína y un cuarto carbohidrato. Mantén horarios regulares.',
  'Ganar masa': 'Suma una colación de proteína y carbohidrato, aumenta porciones de granos y menestras y reparte la proteína en 4 comidas.'
};
const DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
const DESAYUNOS = ['Avena con manzana y canela', 'Tortilla de espinaca con pan integral', 'Quinua con leche y plátano', 'Pan integral con palta y huevo', 'Yogur natural con papaya y linaza', 'Batido de plátano y avena + huevo', 'Tamal ligero con ensalada de fruta'];
const ALMUERZOS = ['Quinua con verduras salteadas y pollo', 'Ceviche de pescado con camote y choclo', 'Lentejas con arroz integral y ensalada', 'Pescado al horno con papa y ensalada', 'Saltado de pollo con verduras y poco arroz', 'Estofado de pollo con quinua y ensalada', 'Sopa de verduras con pescado y camote'];
const CENAS = ['Sopa de lentejas con verduras', 'Pollo al horno con ensalada', 'Tortilla de verduras con tomate', 'Crema de zapallo con huevo', 'Pescado a la plancha con brócoli', 'Ensalada de atún y palta', 'Caldo de gallina ligero con verduras'];

const SUGERENCIAS_COMPRA = ['Quinua', 'Lentejas', 'Pescado fresco', 'Huevos', 'Brócoli', 'Zanahoria', 'Frutas de estación', 'Avena', 'Palta', 'Yogur natural'];

/* ---------- 3. Catálogo de alimentos ---------- */
function renderAlimentos() {
  const q = $('#fq').value.toLowerCase().trim();
  const g = (+$('#fg').value || 100) / 100;
  const tb = $('#ft');
  tb.innerHTML = '';
  const res = ALIMENTOS.filter(f => f[0].toLowerCase().includes(q));
  if (!res.length) {
    tb.innerHTML = '<tr><td colspan="5">No encontramos ese alimento. Prueba con otra palabra.</td></tr>';
    return;
  }
  res.forEach(f => {
    const tr = E('tr');
    [f[0], Math.round(f[1] * g), (f[2] * g).toFixed(1) + ' g', (f[3] * g).toFixed(1) + ' g', (f[4] * g).toFixed(1) + ' g']
      .forEach(v => { const td = E('td'); td.textContent = v; tr.appendChild(td); });
    tb.appendChild(tr);
  });
}
$('#fq').oninput = renderAlimentos;
$('#fg').oninput = renderAlimentos;
renderAlimentos();

/* ---------- 4. Recetas ---------- */
let tipoReceta = 'Todas';

function renderRecetas() {
  const q = $('#ri').value.toLowerCase().trim();
  const box = $('#rl');
  box.innerHTML = '';
  const res = RECETAS.filter(x => (tipoReceta === 'Todas' || x[1] === tipoReceta) && (!q || x[2].some(i => i.includes(q))));
  if (!res.length) {
    box.innerHTML = '<p>No hay recetas con ese filtro. Prueba otro ingrediente o tipo de comida.</p>';
    return;
  }
  res.forEach(([nombre, tipo, ingredientes, prep]) => {
    const d = E('details', '', '<summary></summary><p style="margin:10px 0 4px"><span class="tag"></span></p><strong>Ingredientes</strong><ul class="l"></ul><strong>Preparación</strong><p></p>');
    d.querySelector('summary').textContent = nombre;
    d.querySelector('.tag').textContent = tipo;
    ingredientes.forEach(i => { const li = E('li'); li.textContent = i; d.querySelector('ul').appendChild(li); });
    d.querySelector('p:last-child').textContent = prep;
    box.appendChild(d);
  });
}
tabs($('#rt'), ['Todas', 'Desayuno', 'Almuerzo', 'Cena', 'Snack'], x => { tipoReceta = x; renderRecetas(); });
$('#ri').oninput = renderRecetas;
renderRecetas();

/* ---------- 5. Calculadoras ---------- */
function calcIMC() {
  const p = +$('#p1').value, a = +$('#a1').value / 100, r = $('#r1');
  if (!(p > 0 && a > 0)) { r.textContent = 'Ingresa tu peso y talla.'; return; }
  const v = p / (a * a);
  const cat = v < 18.5 ? 'Bajo peso' : v < 25 ? 'Peso normal' : v < 30 ? 'Sobrepeso' : 'Obesidad';
  r.innerHTML = `<div class="big">${v.toFixed(1)}</div><strong>${cat}</strong><br><span style="font-size:.85rem;color:var(--mu)">Peso saludable para tu talla: ${(18.5 * a * a).toFixed(0)} a ${(24.9 * a * a).toFixed(0)} kg</span>`;
}

// Fórmula de Mifflin-St Jeor
function calcCalorias() {
  const p = +$('#p2').value, a = +$('#a2').value, e = +$('#ed').value, r = $('#r2');
  if (!(p > 0 && a > 0 && e > 0)) { r.textContent = 'Completa todos los datos.'; return; }
  const obj = +$('#ob').value;
  const tmb = 10 * p + 6.25 * a - 5 * e + ($('#sx').value === 'h' ? 5 : -161);
  const kcal = Math.round(tmb * $('#ac').value * (1 + obj));
  const prot = Math.round(p * (obj > 0 ? 1.8 : 1.5));
  const gras = Math.round(kcal * .27 / 9);
  const carb = Math.max(0, Math.round((kcal - prot * 4 - gras * 9) / 4));
  const t = prot * 4 + gras * 9 + carb * 4;
  r.innerHTML = `<div class="big">${kcal} kcal/día</div>
    <div class="bar" aria-hidden="true"><span style="width:${prot * 4 / t * 100}%;background:#DC0B54"></span><span style="width:${carb * 4 / t * 100}%;background:#82B72F"></span><span style="width:${gras * 9 / t * 100}%;background:#F2B233"></span></div>
    Proteínas <strong>${prot} g</strong> · Carbohidratos <strong>${carb} g</strong> · Grasas <strong>${gras} g</strong><br>
    <span style="font-size:.8rem;color:var(--mu)">Fórmula de Mifflin-St Jeor. Es una estimación.</span>`;
}
['p1', 'a1'].forEach(i => ($('#' + i).oninput = calcIMC));
['sx', 'ed', 'p2', 'a2', 'ac', 'ob'].forEach(i => ($('#' + i).oninput = calcCalorias));

/* ---------- 6. Plan de alimentación ---------- */
function renderPlan(objetivo) {
  $('#gnote').textContent = OBJETIVOS[objetivo];
  const tb = $('#pt');
  tb.innerHTML = '';
  DIAS.forEach((d, i) => {
    const tr = E('tr');
    [d, DESAYUNOS[i], ALMUERZOS[i], CENAS[i]].forEach((v, j) => {
      const td = E(j ? 'td' : 'th');
      td.textContent = v;
      tr.appendChild(td);
    });
    tb.appendChild(tr);
  });
}
tabs($('#gt'), Object.keys(OBJETIVOS), renderPlan);
renderPlan('Bajar peso');

/* ---------- 7. Mi seguimiento ---------- */
// Peso
let pesos = S.get('nh_w', []);
const perfil = S.get('nh_p', {});
$('#pn').value = perfil.n || '';
$('#pm').value = perfil.m || '';

function renderPeso() {
  const b = $('#pg');
  if (!pesos.length) {
    b.innerHTML = '<p style="color:var(--mu);margin-top:12px">Aún no hay registros. Guarda tu primer peso.</p>';
    return;
  }
  const w = pesos.map(x => x.v), mn = Math.min(...w) - 1, mx = Math.max(...w) + 1;
  const pts = pesos.map((x, i) => `${pesos.length > 1 ? i / (pesos.length - 1) * 280 + 10 : 150},${70 - (x.v - mn) / (mx - mn) * 60}`).join(' ');
  const last = pesos[pesos.length - 1].v, dif = (last - pesos[0].v).toFixed(1);
  b.innerHTML = `<svg viewBox="0 0 300 80" style="width:100%;margin-top:12px" role="img" aria-label="Evolución del peso"><polyline points="${pts}" fill="none" stroke="#DC0B54" stroke-width="2.5"/></svg><p style="margin:0;font-size:.9rem"></p>`;
  b.querySelector('p').textContent = `Último: ${last} kg · Cambio: ${dif > 0 ? '+' : ''}${dif} kg` + (perfil.m ? ` · Meta: ${perfil.m} kg` : '');
}

$('#pb').onclick = () => {
  const v = parseFloat($('#pw').value);
  if (!(v > 0)) { toast('Ingresa un peso válido'); return; }
  pesos.push({ v, d: new Date().toISOString().slice(0, 10) });
  pesos = pesos.slice(-30);
  perfil.n = $('#pn').value;
  perfil.m = $('#pm').value;
  S.set('nh_w', pesos);
  S.set('nh_p', perfil);
  renderPeso();
  toast(perfil.n ? `Guardado, ${perfil.n}` : 'Peso guardado');
};

confirmButton($('#pr'), () => {
  pesos = [];
  delete perfil.n;
  delete perfil.m;
  S.set('nh_w', pesos);
  S.set('nh_p', perfil);
  ['pn', 'pw', 'pm'].forEach(i => ($('#' + i).value = ''));
  renderPeso();
  toast('Perfil y peso reiniciados');
});
renderPeso();

// Agua
let agua = S.get('nh_wc', { d: '', n: 0 });
const hoy = new Date().toDateString();
if (agua.d !== hoy) agua = { d: hoy, n: 0 };

function renderAgua() {
  $('#wc').textContent = agua.n + ' / 8';
  S.set('nh_wc', agua);
}
$('#wa').onclick = () => { agua.n++; renderAgua(); };
$('#wr').onclick = () => { agua.n = 0; renderAgua(); };
renderAgua();

let recordatorio;
$('#wi').onchange = e => {
  clearInterval(recordatorio);
  const min = +e.target.value;
  if (min) recordatorio = setInterval(() => toast('Hora de tomar un vaso de agua'), min * 60000);
};

// Lista de compras
let compras = S.get('nh_s', []);

function guardarCompras() { S.set('nh_s', compras); renderCompras(); }

function renderCompras() {
  const b = $('#sl');
  b.innerHTML = '';
  compras.forEach((x, i) => {
    const r = E('div', 'ck' + (x.d ? ' d' : ''), '<input type="checkbox"><span></span><button aria-label="Quitar">×</button>');
    r.querySelector('input').checked = x.d;
    r.querySelector('span').textContent = x.t;
    r.querySelector('input').onchange = e => { x.d = e.target.checked; guardarCompras(); };
    r.querySelector('button').onclick = () => { compras.splice(i, 1); guardarCompras(); };
    b.appendChild(r);
  });
  if (!compras.length) b.innerHTML = '<p style="color:var(--mu);margin-top:10px">Tu lista está vacía. Agrega un producto.</p>';
}

function agregarCompra() {
  const v = $('#si').value.trim();
  if (!v) return;
  compras.push({ t: v, d: false });
  $('#si').value = '';
  guardarCompras();
}
$('#sb').onclick = agregarCompra;
$('#si').onkeydown = e => { if (e.key === 'Enter') agregarCompra(); };
$('#sd').onclick = () => {
  SUGERENCIAS_COMPRA.forEach(t => { if (!compras.some(x => x.t === t)) compras.push({ t, d: false }); });
  guardarCompras();
};
confirmButton($('#sr'), () => { compras = []; guardarCompras(); toast('Lista de compras reiniciada'); });
renderCompras();

/* ---------- 8. Descargas PDF (jsPDF) ---------- */
// Crea un PDF con la cabecera de Nutrihouse y devuelve helpers para escribir
function nuevoPDF(titulo) {
  if (!(window.jspdf && window.jspdf.jsPDF)) {
    toast('No se pudo cargar el generador de PDF. Revisa tu conexión');
    return null;
  }
  const d = new window.jspdf.jsPDF({ unit: 'mm', format: 'a4' }), M = 18, WD = 174;
  let y = 40;
  d.setFillColor(220, 11, 84);
  d.rect(0, 0, 210, 26, 'F');
  d.setTextColor(255, 255, 255);
  d.setFont('helvetica', 'bold');
  d.setFontSize(18);
  d.text(titulo, M, 16);

  const linea = (t, sz, col = [40, 30, 36], bold = false) => {
    d.setFontSize(sz);
    d.setFont('helvetica', bold ? 'bold' : 'normal');
    d.setTextColor(...col);
    d.splitTextToSize(t, WD).forEach(l => {
      if (y > 278) { d.addPage(); y = 20; }
      d.text(l, M, y);
      y += sz * .45 + 1.8;
    });
  };
  const titulo2 = t => { y += 4; linea(t, 13, [220, 11, 84], true); y += 1; };
  const pie = t => { d.setFontSize(9); d.setFont('helvetica', 'normal'); d.setTextColor(107, 87, 96); d.text(t, M, 288); };

  linea('Fecha: ' + new Date().toLocaleDateString('es-PE'), 10, [107, 87, 96]);
  return { d, linea, titulo2, pie };
}

$('#dl').onclick = () => {
  const pdf = nuevoPDF('Nutrihouse · Mi seguimiento');
  if (!pdf) return;
  const { d, linea, titulo2, pie } = pdf;
  const nombre = $('#pn').value.trim() || perfil.n || '', meta = $('#pm').value || perfil.m || '';
  titulo2('Perfil y peso');
  linea('Nombre: ' + (nombre || '-'), 11);
  linea('Meta: ' + (meta ? meta + ' kg' : '-'), 11);
  if (pesos.length) pesos.forEach(x => linea(x.d + ':  ' + x.v + ' kg', 11));
  else linea('Sin registros de peso', 11);
  titulo2('Agua');
  linea('Vasos de hoy: ' + agua.n + ' de 8', 11);
  titulo2('Lista de compras saludables');
  if (compras.length) compras.forEach(x => linea((x.d ? '[X] ' : '[  ] ') + x.t, 11));
  else linea('Lista vacía', 11);
  pie('Nutrihouse · WhatsApp 964 856 778 · Información educativa, no reemplaza tu consulta.');
  d.save('nutrihouse-mi-seguimiento.pdf');
  toast('Archivo listo');
};

$('#cdl').onclick = () => {
  const r1 = $('#r1').innerText.trim(), r2 = $('#r2').innerText.trim();
  if (!r1 || !r2) { toast('Primero calcula tu IMC y tus calorías'); return; }
  const pdf = nuevoPDF('Nutrihouse · Resultados');
  if (!pdf) return;
  const { d, linea, titulo2, pie } = pdf;
  titulo2('IMC');
  r1.split('\n').forEach(t => t.trim() && linea(t.trim(), 11));
  titulo2('Calorías y macronutrientes diarios');
  r2.split('\n').forEach(t => t.trim() && linea(t.trim(), 11));
  pie('Nutrihouse · WhatsApp 964 856 778 · Estimación orientativa, no reemplaza tu consulta.');
  d.save('nutrihouse-resultados.pdf');
  toast('Archivo listo');
};

/* ---------- 9. Galería, carrusel y menú ---------- */
// Zoom de imágenes con data-z
document.addEventListener('click', e => {
  const t = e.target;
  if (t.matches && t.matches('img[data-z]')) {
    $('#zi').src = t.src;
    $('#zi').alt = t.alt;
    $('#zd').showModal();
  }
});
$('#zc').onclick = () => $('#zd').close();

// Carrusel "Nosotros" (avanza solo cada 8 s)
(() => {
  const h = $('#hs'), AUTO_MS = 8000;
  let timer;
  const pagina = () => Math.round(h.scrollLeft / h.clientWidth);
  const siguiente = () => h.scrollTo({ left: pagina() >= 1 ? 0 : h.clientWidth, behavior: 'smooth' });
  const reiniciar = () => {
    clearInterval(timer);
    if (!matchMedia('(prefers-reduced-motion:reduce)').matches) timer = setInterval(siguiente, AUTO_MS);
  };
  $('#hp').onclick = () => { h.scrollBy({ left: -h.clientWidth, behavior: 'smooth' }); reiniciar(); };
  $('#hx').onclick = () => { h.scrollBy({ left: h.clientWidth, behavior: 'smooth' }); reiniciar(); };
  h.addEventListener('scroll', () => ($('#hl').textContent = (pagina() + 1) + ' / 2'));
  ['pointerdown', 'keydown'].forEach(ev => h.addEventListener(ev, reiniciar));
  reiniciar();
})();

// Menú hamburguesa (móvil)
(() => {
  const btn = $('#mb'), nav = $('#nl');
  const cerrar = () => {
    nav.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', 'Abrir menú');
  };
  btn.onclick = () => {
    const abierto = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', abierto);
    btn.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
  };
  nav.addEventListener('click', e => { if (e.target.closest('a')) cerrar(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') cerrar(); });
  matchMedia('(min-width:981px)').addEventListener('change', cerrar);
})();

/* ---------- 10. Contacto por WhatsApp ---------- */
$('#cs').onclick = () => {
  const nombre = $('#cn').value.trim(), err = $('#ce');
  if (!nombre) { err.textContent = 'Escribe tu nombre para continuar.'; $('#cn').focus(); return; }
  err.textContent = '';
  const msg = `Hola Nutrihouse, soy ${nombre}. Quiero una consulta ${$('#cm').value.toLowerCase()}. Teléfono: ${$('#ct').value || '-'}. Objetivo: ${$('#co').value || '-'}`;
  window.open(`https://wa.me/${WHATSAPP}?text=` + encodeURIComponent(msg), '_blank', 'noopener');
};
