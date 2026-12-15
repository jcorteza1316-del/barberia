// Chatbot Nutrihouse: usa /api/chat (Claude) y, si no está disponible, respuestas locales.
// Permite adjuntar los PDF que genera la propia web (Resultados y Mi seguimiento).
(() => {
  const WA = 'https://wa.me/51964856778';
  const MAX_PDF = 2 * 1024 * 1024; // 2 MB
  const KB = [
    [/hola|buen(os|as)|hey|saludo/, '¡Hola! 👋 Soy Nutri, el asistente de Nutrihouse. Puedo contarte sobre nuestros servicios, sedes, cómo pedir cita o darte tips de alimentación. También puedes adjuntarme con 📎 el PDF de tus resultados de la calculadora.'],
    [/cita|reserv|agend|consulta|turno/, 'Para pedir tu cita escríbenos por WhatsApp al 964 856 778 o usa el formulario de "Consultas y citas". Atendemos presencial, virtual y a domicilio.'],
    [/precio|costo|cu[aá]nto|tarifa|paquete/, 'Los precios dependen del servicio y del paquete. Escríbenos por WhatsApp al 964 856 778 y te enviamos la información actualizada.'],
    [/horario|hora|abren|atienden/, 'Coordinamos los horarios contigo según disponibilidad. Escríbenos por WhatsApp al 964 856 778.'],
    [/d[oó]nde|direcci|ubica|sede|local|chiclayo|piura/, 'Tenemos dos sedes:\n• Jacarandas 230, Dpto. 201, Santa Victoria, Chiclayo\n• Av. Las Palmeras Mz. LL Lote 58, Urb. Santa María del Pinar, Piura\nTambién atendemos virtual y a domicilio.'],
    [/virtual|online|zoom|distancia|domicilio/, 'Sí, atendemos de forma virtual desde donde estés y también a domicilio. Pide tu cita por WhatsApp al 964 856 778.'],
    [/servicio|especialidad|ofrecen/, 'Ofrecemos nutrición para obesidad y sobrepeso, niños, maternidad y fertilidad, diabetes, nutrición deportiva y educación nutricional. También asesoría en servicios de alimentación.'],
    [/bajar|adelgaz|perder peso|sobrepeso|obesidad/, 'Para bajar de peso, nuestro plan recomienda: porciones moderadas de carbohidratos, mitad del plato de verduras, proteína magra en cada comida y cenas ligeras. Un plan personalizado hace la diferencia: pide tu cita por WhatsApp.'],
    [/diabet|az[uú]car|glucosa/, 'En diabetes la alimentación es clave. Te recomendamos una consulta para diseñar un plan seguro para ti. Escríbenos al 964 856 778.'],
    [/embaraz|gestante|fertilidad|lactancia/, 'Acompañamos todas las etapas del embarazo y la fertilidad. Lo ideal es una evaluación personalizada: pide tu cita por WhatsApp al 964 856 778.'],
    [/niñ|hij|beb|infantil/, 'Las necesidades de los niños dependen de su edad, peso y actividad. Te orientamos en cada etapa; agenda una consulta por WhatsApp.'],
    [/pdf|adjunt|archivo|resultado/, 'Puedes adjuntarme con el botón 📎 el PDF que descargas en "Calculadoras" (nutrihouse-resultados.pdf) o en "Mi seguimiento", y te explico tus resultados.'],
    [/imc|calor|macro|calcul/, 'En la sección "Calculadoras" puedes calcular tu IMC, calorías y macronutrientes diarios. Si descargas el PDF, adjúntamelo con 📎 y lo revisamos juntos.'],
    [/receta|cocinar|prepar/, 'En la sección "Recetas" encontrarás opciones saludables con ingredientes peruanos como quinua, pescado y camote. ¡Puedes filtrar por ingrediente!'],
    [/agua|hidrat/, 'La meta en "Mi seguimiento" es de 8 vasos de agua al día, y puedes activar un recordatorio cada 30, 60 o 90 minutos.'],
    [/gracias|genial|perfecto/, '¡Con gusto! Si quieres un plan hecho para ti, escríbenos por WhatsApp al 964 856 778. 💚'],
  ];
  /* ---------- Búsqueda en el contenido real de la página (modo sin IA) ---------- */
  const STOP = new Set('a al algo como con cual cuales de del donde el ella en es esa ese eso esta este esto hay la las lo los me mi mis o para pero por que se si sin sobre su sus te tu tus un una uno y ya quiero saber dime puedes informacion info cuentame explicame acerca tienen tiene hacen cuanto cuanta cuantos cuantas nutrihouse web pagina'.split(' '));
  const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9ñ\s]/g, ' ');
  const stem = w => w.length > 4 ? w.replace(/(es|s)$/, '') : w;
  const tokens = s => norm(s).split(/\s+/).filter(w => w.length > 2 && !STOP.has(w)).map(stem);
  const clean = el => (el ? el.textContent : '').replace(/\s+/g, ' ').trim();
  const sectionName = el => {
    const s = el.closest('section, .hero');
    const h = s && s.querySelector('h2');
    return h ? h.textContent.trim() : 'Inicio';
  };

  let INDEX = null;
  const buildIndex = () => {
    const docs = [];
    const push = (title, body, section, extra = '') => {
      if (!body && !title) return;
      docs.push({ title, body, section, tTok: new Set(tokens(title)), tok: new Set(tokens(title + ' ' + body + ' ' + extra)) });
    };
    // Títulos de bloque (h2) con el resumen de sus tarjetas
    document.querySelectorAll('main h2').forEach(h2 => {
      const cont = h2.parentElement;
      const cards = [...cont.querySelectorAll(':scope > .grid > .card, :scope .grid > .card')].slice(0, 8);
      const body = cards.length
        ? cards.map(c => '• ' + clean(c.querySelector('h3')) + ': ' + clean(c.querySelector('p'))).join('\n')
        : clean(h2.nextElementSibling && h2.nextElementSibling.tagName === 'P' ? h2.nextElementSibling : null);
      push(h2.textContent.trim(), body, sectionName(h2));
    });
    // Tarjetas, artículos del blog y bloques con h3
    document.querySelectorAll('main .card, main article').forEach(c => {
      const h = c.querySelector('h3');
      if (!h) return;
      const body = [...c.querySelectorAll('p, li')].map(clean).filter(Boolean).join('\n');
      push(h.textContent.trim(), body, sectionName(c));
    });
    // Hero
    const hero = document.querySelector('.hero');
    if (hero) push(clean(hero.querySelector('h1')), [...hero.querySelectorAll('p')].map(clean).filter(t => t.length > 30).join('\n'), 'Inicio');
    // Recetas (generadas por app.js)
    document.querySelectorAll('#rl details').forEach(d => {
      const t = clean(d.querySelector('summary'));
      const ing = [...d.querySelectorAll('li')].map(clean).join(', ');
      const ps = d.querySelectorAll('p');
      push('Receta: ' + t, 'Ingredientes: ' + ing + '\nPreparación: ' + clean(ps[ps.length - 1]), 'Recetas saludables', 'receta preparar cocinar');
    });
    // Lista completa del catálogo dentro del bloque "Catálogo de alimentos"
    const cat = docs.find(x => /cat[aá]logo de alimentos/i.test(x.title));
    const rows = [...document.querySelectorAll('#ft tr')].map(tr => [...tr.children].map(clean)).filter(c => c.length === 5);
    if (cat && rows.length) {
      cat.body = 'Valores aproximados por 100 g (kcal · proteína · carbohidratos · grasas):\n' + rows.map(c => `• ${c[0]}: ${c[1]} kcal · ${c[2]} g · ${c[3]} g · ${c[4]} g`).join('\n') + '\nEn la web puedes cambiar la porción para recalcular.';
      cat.tok = new Set(tokens(cat.title + ' ' + cat.body + ' alimento alimentos calorias lista'));
    }
    // Catálogo de alimentos (generado por app.js)
    document.querySelectorAll('#ft tr').forEach(tr => {
      const c = [...tr.children].map(clean);
      if (c.length === 5) push(c[0], `Por ${(document.querySelector('#fg') || {}).value || 100} g (valores aproximados del catálogo): ${c[1]} kcal · proteína ${c[2]} · carbohidratos ${c[3]} · grasas ${c[4]}`.replace(/(\d)( ·|$)/g, '$1 g$2').replace('kcal g', 'kcal'), 'Catálogo de alimentos', 'calorias kcal proteina carbohidrato grasa macro');
    });
    // Galería de comunidad
    document.querySelectorAll('main figcaption').forEach(f => push(clean(f), 'Foto en la sección "Nutrihouse en la comunidad" del blog.', 'Blog de nutrición', 'comunidad evento'));
    return docs;
  };

  const searchPage = q => {
    if (!INDEX) INDEX = buildIndex();
    const qt = [...new Set(tokens(q))];
    if (!qt.length) return null;
    let best = null;
    for (const d of INDEX) {
      let hits = 0, score = 0;
      for (const w of qt) {
        const inTitle = d.tTok.has(w), inBody = d.tok.has(w) || [...d.tok].some(x => x.length > 4 && w.length > 4 && (x.startsWith(w) || w.startsWith(x)));
        if (inTitle) { hits++; score += 3; } else if (inBody) { hits++; score += 1; }
      }
      const cover = hits / qt.length;
      const titleCover = d.tTok.size ? qt.filter(w => d.tTok.has(w)).length / d.tTok.size : 0;
      score = score * cover + titleCover * 4;
      if (!best || score > best.score) best = { d, score, cover };
    }
    return best && best.cover >= 0.5 && best.score >= 2 ? best : null;
  };
  let lastDoc = null;
  const FOLLOW = /^(y\s|dime|d[ií]melo|cu[aá]les|mu[eé]strame|lista|detalla|explica|m[aá]s|ampl[ií]a|por aqu[ií]|aqu[ií]|ok|s[ií]\b|cuentame|cu[eé]ntame)/i;
  const fmtDoc = ({ d }) => {
    lastDoc = d;
    const body = d.body.length > 1600 ? d.body.slice(0, 1600).replace(/\s\S*$/, '') + '…' : d.body;
    return `${d.title}\n${body}\n\n(Lo encuentras en la sección "${d.section}" de la web.)`;
  };

  const localReply = q => {
    const t = q.toLowerCase().trim();
    const found = searchPage(q);
    if (lastDoc && FOLLOW.test(t) && (!found || found.score < 5)) return fmtDoc({ d: lastDoc });
    if (found && found.score >= 5) return fmtDoc(found); // coincidencia fuerte con la página
    const hit = KB.find(([re]) => re.test(t));
    if (hit) return hit[1];
    if (found) return fmtDoc(found);
    return 'No encontré eso en la web de Nutrihouse. Puedo ayudarte con: servicios, sedes, citas, recetas, catálogo de alimentos, calculadoras, plan alimenticio, Mi seguimiento y blog. Para otras consultas escríbenos por WhatsApp al 964 856 778.';
  };

  /* ---------- Lectura de PDF generados por la web (jsPDF, texto sin comprimir) ---------- */
  const pdfText = bytes => {
    const raw = new TextDecoder('windows-1252').decode(bytes);
    const out = [];
    const re = /\(((?:\\.|[^\\)])*)\)\s*Tj/g;
    let m;
    while ((m = re.exec(raw))) {
      out.push(m[1].replace(/\\([()\\])/g, '$1').replace(/\\(\d{3})/g, (_, o) => String.fromCharCode(parseInt(o, 8))));
    }
    return out.join('\n');
  };
  const toBase64 = bytes => {
    let bin = '';
    for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(bin);
  };

  // Análisis local (sin IA) de los PDF de la web
  const PLAN = {
    bajo: 'Para ganar peso de forma saludable, el plan "Ganar masa" sugiere sumar una colación de proteína y carbohidrato, aumentar granos y menestras y repartir la proteína en 4 comidas.',
    normal: 'Para mantenerte, el plan "Mantener" sugiere un plato equilibrado: mitad verduras, un cuarto proteína y un cuarto carbohidrato, con horarios regulares.',
    alto: 'El plan "Bajar peso" sugiere porciones moderadas de carbohidratos, mitad del plato de verduras, proteína magra en cada comida y cenas ligeras.',
  };
  const analyzeLocal = text => {
    if (/Resultados/.test(text)) {
      const imc = (text.match(/IMC\s*\n\s*([\d.]+)/) || [])[1];
      const cat = (text.match(/(Bajo peso|Peso normal|Sobrepeso|Obesidad)/) || [])[1];
      const rango = (text.match(/Peso saludable para tu talla:\s*([^\n]+)/) || [])[1];
      const kcal = (text.match(/(\d+)\s*kcal/) || [])[1];
      const prot = (text.match(/Prote\S*\s*([\d]+)\s*g/) || [])[1];
      const carb = (text.match(/Carbohidratos\s*([\d]+)\s*g/) || [])[1];
      const gras = (text.match(/Grasas\s*([\d]+)\s*g/) || [])[1];
      const fecha = (text.match(/Fecha:\s*([^\n]+)/) || [])[1];
      const l = ['Revisé tu PDF de resultados' + (fecha ? ' del ' + fecha : '') + ':'];
      if (imc) l.push(`• IMC: ${imc}${cat ? ' (' + cat + ')' : ''}`);
      if (rango) l.push(`• Peso saludable para tu talla: ${rango}`);
      if (kcal) l.push(`• Calorías diarias estimadas: ${kcal} kcal`);
      if (prot || carb || gras) l.push(`• Macros: proteínas ${prot || '-'} g · carbohidratos ${carb || '-'} g · grasas ${gras || '-'} g`);
      if (cat) l.push(cat === 'Bajo peso' ? PLAN.bajo : cat === 'Peso normal' ? PLAN.normal : PLAN.alto);
      l.push('Es una estimación orientativa. Para un plan hecho para ti, pide tu cita por WhatsApp al 964 856 778.');
      return l.join('\n');
    }
    if (/Mi seguimiento/.test(text)) {
      const meta = (text.match(/Meta:\s*([^\n]+)/) || [])[1];
      const pesos = [...text.matchAll(/\d:\s{2}([\d.]+) kg/g)].map(x => +x[1]);
      const vasos = (text.match(/Vasos de hoy:\s*(\d+)/) || [])[1];
      const l = ['Revisé tu PDF de "Mi seguimiento":'];
      if (meta) l.push('• Meta: ' + meta);
      if (pesos.length) {
        const dif = (pesos[pesos.length - 1] - pesos[0]).toFixed(1);
        l.push(`• Registros de peso: ${pesos.length} (de ${pesos[0]} a ${pesos[pesos.length - 1]} kg, ${dif > 0 ? '+' : ''}${dif} kg)`);
      }
      if (vasos) l.push(`• Agua hoy: ${vasos} de 8 vasos${+vasos < 8 ? ' — ¡te faltan ' + (8 - vasos) + '!' : ' ✔'}`);
      l.push('Sigue registrando tu avance. Si quieres que la nutricionista lo revise, escríbenos al 964 856 778.');
      return l.join('\n');
    }
    return 'Este PDF no parece generado por la web de Nutrihouse. Solo puedo revisar los PDF de "Calculadoras" (Resultados) y "Mi seguimiento".';
  };

  /* ---------- Estilos ---------- */
  const css = document.createElement('style');
  css.textContent = `
  #nbot-btn{position:fixed;right:18px;bottom:calc(18px + env(safe-area-inset-bottom,0px));z-index:41;width:58px;height:58px;border-radius:50%;border:0;cursor:pointer;background:var(--pk);color:#fff;box-shadow:0 6px 18px rgba(0,0,0,.25);display:flex;align-items:center;justify-content:center}
  #nbot-btn:hover{transform:scale(1.05)}
  #nbot{position:fixed;right:18px;bottom:calc(86px + env(safe-area-inset-bottom,0px));z-index:42;width:min(370px,calc(100vw - 24px));height:min(540px,calc(100vh - 120px));background:var(--bg);color:var(--tx);border:1px solid var(--bd);border-radius:18px;box-shadow:0 12px 40px rgba(0,0,0,.25);display:none;flex-direction:column;overflow:hidden;font-family:Poppins,system-ui,sans-serif}
  #nbot.open{display:flex}
  #nbot header{position:static;display:flex;align-items:center;gap:10px;padding:12px 14px;background:var(--pk);color:#fff;border:0}
  #nbot header img{width:34px;height:34px;border-radius:50%;background:#fff}
  #nbot header b{display:block;font-size:.95rem}#nbot header small{opacity:.85;font-size:.75rem}
  #nbot header button{margin-left:auto;background:none;border:0;color:#fff;font-size:1.4rem;cursor:pointer;line-height:1}
  #nbot-log{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:8px;background:var(--bg2)}
  .nb-m{max-width:85%;padding:9px 12px;border-radius:14px;font-size:.88rem;line-height:1.45;white-space:pre-wrap;word-wrap:break-word}
  .nb-m a{color:inherit;font-weight:600}
  .nb-b{align-self:flex-start;background:var(--bg);border:1px solid var(--bd);border-bottom-left-radius:4px}
  .nb-u{align-self:flex-end;background:var(--pk);color:#fff;border-bottom-right-radius:4px}
  .nb-t{opacity:.6;font-style:italic}
  .nb-file{display:inline-flex;align-items:center;gap:6px;background:rgba(255,255,255,.2);border-radius:8px;padding:4px 8px;margin-bottom:4px;font-size:.8rem}
  #nbot-q{display:flex;flex-wrap:wrap;gap:6px;padding:8px 12px 0;background:var(--bg2)}
  #nbot-q button{border:1px solid var(--pk);background:var(--bg);color:var(--pk);border-radius:99px;padding:4px 10px;font:500 .75rem Poppins,sans-serif;cursor:pointer}
  #nbot-att{display:none;align-items:center;gap:6px;margin:0 10px;padding:6px 10px;border:1px dashed var(--pk);border-radius:10px;font-size:.78rem;color:var(--tx);background:var(--bg2)}
  #nbot-att.on{display:flex}
  #nbot-att span{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  #nbot-att button{background:none;border:0;color:var(--pk);font-size:1.1rem;cursor:pointer;line-height:1}
  #nbot form{display:flex;gap:6px;padding:10px;border-top:1px solid var(--bd);background:var(--bg);align-items:center}
  #nbot form input[type=text]{flex:1;min-width:0;padding:10px 12px;border:1px solid var(--bd);border-radius:99px;font:inherit;font-size:.88rem;background:var(--bg);color:var(--tx);margin:0}
  #nbot form button{flex:none;border:0;border-radius:50%;width:40px;height:40px;background:var(--pk);color:#fff;cursor:pointer;font-size:1rem}
  #nbot form button.clip{background:var(--bg2);color:var(--pk);border:1px solid var(--bd)}
  #nbot .nb-f{font-size:.68rem;text-align:center;color:var(--mu);padding:0 10px 8px;background:var(--bg)}`;
  document.head.appendChild(css);

  /* ---------- Estructura ---------- */
  const btn = document.createElement('button');
  btn.id = 'nbot-btn';
  btn.type = 'button';
  btn.setAttribute('aria-label', 'Abrir chat de Nutrihouse');
  btn.innerHTML = '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/></svg>';

  const box = document.createElement('div');
  box.id = 'nbot';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-label', 'Chat de Nutrihouse');
  box.innerHTML = `
    <header><img src="img/logo.jpg" alt=""><div><b>Nutri · Asistente</b><small>Nutrihouse · en línea</small></div><button type="button" aria-label="Cerrar chat">×</button></header>
    <div id="nbot-log" aria-live="polite"></div>
    <div id="nbot-q"></div>
    <div id="nbot-att"><span></span><button type="button" aria-label="Quitar adjunto">×</button></div>
    <form>
      <input type="file" accept="application/pdf,.pdf" hidden>
      <button type="button" class="clip" aria-label="Adjuntar PDF de resultados" title="Adjuntar PDF de la calculadora o de Mi seguimiento">📎</button>
      <input type="text" placeholder="Escribe o adjunta tu PDF..." aria-label="Tu mensaje" maxlength="1000" autocomplete="off">
      <button type="submit" aria-label="Enviar">➤</button>
    </form>
    <div class="nb-f">Orientación general, no reemplaza una consulta. Guardamos esta conversación para mejorar la atención.</div>`;
  document.body.append(btn, box);

  const log = box.querySelector('#nbot-log');
  const form = box.querySelector('form');
  const input = form.querySelector('input[type=text]');
  const fileIn = form.querySelector('input[type=file]');
  const att = box.querySelector('#nbot-att');
  const history = [];
  let busy = false;
  let pending = null; // { name, data (base64), text }

  /* ---------- Registro de la conversación (se guarda en /api/log) ---------- */
  const newId = () => (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2, 12));
  const SID = newId(); // una conversación por visita/pestaña
  const transcript = [];
  const startedAt = new Date().toISOString();
  // upload (opcional): { index, data } — el PDF original se guarda una sola vez junto a su mensaje
  const saveLog = upload => {
    fetch('/api/log', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sid: SID, startedAt, messages: transcript, upload }),
      keepalive: !upload, // keepalive no admite cuerpos grandes
    })
      .then(r => (upload && r.ok ? r.json() : null))
      .then(j => { if (j && j.filePath && transcript[upload.index]) transcript[upload.index].filePath = j.filePath; })
      .catch(() => {});
  };

  const esc = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const linkify = s => esc(s)
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener">$1</a>')
    .replace(/(?<![\d/])(964\s?856\s?778)/g, `<a href="${WA}" target="_blank" rel="noopener">$1</a>`);
  const add = (text, who, fileName) => {
    const d = document.createElement('div');
    d.className = 'nb-m ' + who;
    d.innerHTML = (fileName ? `<div class="nb-file">📄 ${esc(fileName)}</div>\n` : '') + linkify(text);
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
    return d;
  };

  /* ---------- Adjuntar PDF ---------- */
  const clearAtt = () => { pending = null; fileIn.value = ''; att.classList.remove('on'); };
  form.querySelector('.clip').onclick = () => fileIn.click();
  att.querySelector('button').onclick = clearAtt;
  fileIn.onchange = async () => {
    const f = fileIn.files[0];
    if (!f) return;
    if (!/\.pdf$/i.test(f.name) && f.type !== 'application/pdf') { add('Solo puedo recibir archivos PDF.', 'nb-b'); return clearAtt(); }
    if (f.size > MAX_PDF) { add('El PDF es muy pesado (máximo 2 MB). Adjunta el que descargas desde la web.', 'nb-b'); return clearAtt(); }
    const bytes = new Uint8Array(await f.arrayBuffer());
    if (new TextDecoder().decode(bytes.subarray(0, 5)) !== '%PDF-') { add('Ese archivo no es un PDF válido.', 'nb-b'); return clearAtt(); }
    pending = { name: f.name, data: toBase64(bytes), text: pdfText(bytes) };
    att.querySelector('span').textContent = '📄 ' + f.name;
    att.classList.add('on');
    input.placeholder = 'Agrega una pregunta (opcional) y envía';
    input.focus();
  };

  /* ---------- Envío ---------- */
  async function send(text) {
    text = text.trim();
    const file = pending;
    if ((!text && !file) || busy) return;
    if (!text) text = 'Revisa mis resultados y dime qué me recomiendas según la web.';
    busy = true;
    clearAtt();
    input.placeholder = 'Escribe o adjunta tu PDF...';
    add(text, 'nb-u', file && file.name);

    const payload = history.slice(-12).concat({ role: 'user', content: text });
    const userIndex = transcript.length;
    transcript.push({
      role: 'user', text, at: new Date().toISOString(),
      file: file && file.name, fileText: file && file.text.slice(0, 3000),
      filePath: file ? `chat-files/${SID}/${userIndex}.pdf` : undefined, // misma ruta que usa /api/log
    });
    history.push({ role: 'user', content: file ? `[Adjunté el PDF "${file.name}". Contenido:\n${file.text.slice(0, 3000)}]\n${text}` : text });

    const typing = add(file ? 'Leyendo tu PDF…' : 'Escribiendo…', 'nb-b nb-t');
    let reply;
    try {
      const r = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: payload, attachment: file ? { name: file.name, data: file.data } : undefined }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(r.status + ' ' + (j.error || ''));
      reply = j.reply;
    } catch (e) {
      console.warn('[Nutri] respuesta alternativa:', e.message);
      reply = null;
    }
    const mode = reply ? 'ia' : 'local';
    if (!reply) reply = file ? analyzeLocal(file.text) : localReply(text);
    typing.remove();
    add(reply, 'nb-b');
    history.push({ role: 'assistant', content: reply });
    transcript.push({ role: 'assistant', text: reply, mode, at: new Date().toISOString() });
    saveLog(file ? { index: userIndex, data: file.data } : undefined);
    busy = false;
  }

  const QUICK = ['¿Cómo pido una cita?', '¿Dónde están ubicados?', '📎 Revisar mi PDF de resultados', 'Tips para bajar de peso'];
  const q = box.querySelector('#nbot-q');
  QUICK.forEach(t => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = t;
    b.onclick = () => {
      if (t.startsWith('📎')) return fileIn.click();
      q.remove();
      send(t);
    };
    q.appendChild(b);
  });

  let greeted = false;
  const toggle = open => {
    box.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
    if (open) {
      if (!greeted) { add('¡Hola! 👋 Soy Nutri, el asistente virtual de Nutrihouse. ¿En qué te ayudo hoy?\nTambién puedes adjuntarme con 📎 el PDF de tus resultados de la calculadora.', 'nb-b'); greeted = true; }
      input.focus();
    }
  };
  btn.onclick = () => toggle(!box.classList.contains('open'));
  box.querySelector('header button').onclick = () => toggle(false);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') toggle(false); });
  form.onsubmit = e => { e.preventDefault(); const v = input.value; input.value = ''; send(v); };
})();
