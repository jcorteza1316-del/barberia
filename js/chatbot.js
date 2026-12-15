// Chatbot Nutrihouse: usa /api/chat (Claude) y, si no está disponible, respuestas locales.
(() => {
  const WA = 'https://wa.me/51964856778';
  const KB = [
    [/hola|buen(os|as)|hey|saludo/, '¡Hola! 👋 Soy Nutri, el asistente de Nutrihouse. Puedo contarte sobre nuestros servicios, sedes, cómo pedir cita o darte tips de alimentación.'],
    [/cita|reserv|agend|consulta|turno/, 'Para pedir tu cita escríbenos por WhatsApp al 964 856 778 o usa el formulario de "Consultas y citas". Atendemos presencial, virtual y a domicilio.'],
    [/precio|costo|cu[aá]nto|tarifa|paquete/, 'Los precios dependen del servicio y del paquete. Escríbenos por WhatsApp al 964 856 778 y te enviamos la información actualizada.'],
    [/horario|hora|abren|atienden/, 'Coordinamos los horarios contigo según disponibilidad. Escríbenos por WhatsApp al 964 856 778.'],
    [/d[oó]nde|direcci|ubica|sede|local|chiclayo|piura/, 'Tenemos dos sedes:\n• Jacarandas 230, Dpto. 201, Santa Victoria, Chiclayo\n• Av. Las Palmeras Mz. LL Lote 58, Urb. Santa María del Pinar, Piura\nTambién atendemos virtual y a domicilio.'],
    [/virtual|online|zoom|distancia|domicilio/, 'Sí, atendemos de forma virtual desde donde estés y también a domicilio. Pide tu cita por WhatsApp al 964 856 778.'],
    [/servicio|especialidad|ofrecen|atienden/, 'Ofrecemos nutrición para obesidad y sobrepeso, niños, maternidad y fertilidad, diabetes, nutrición deportiva y educación nutricional. También asesoría en servicios de alimentación.'],
    [/bajar|adelgaz|perder peso|sobrepeso|obesidad/, 'Para bajar de peso de forma sostenible: mitad del plato con verduras, proteína magra en cada comida, porciones moderadas de arroz o papa y agua en lugar de gaseosa. Un plan personalizado hace la diferencia: pide tu cita por WhatsApp.'],
    [/diabet|az[uú]car|glucosa/, 'En diabetes la alimentación es clave. Te recomendamos una consulta para diseñar un plan seguro para ti. Escríbenos al 964 856 778.'],
    [/embaraz|gestante|fertilidad|lactancia/, 'Acompañamos todas las etapas del embarazo y la fertilidad. Lo ideal es una evaluación personalizada: pide tu cita por WhatsApp al 964 856 778.'],
    [/niñ|hij|beb|infantil/, 'Las necesidades de los niños dependen de su edad, peso y actividad. Te orientamos en cada etapa; agenda una consulta por WhatsApp.'],
    [/imc|calor|macro|calcul/, 'En la sección "Calculadoras" puedes calcular tu IMC, calorías y macronutrientes diarios. Son una guía general; tu nutricionista los ajusta a tu caso.'],
    [/receta|cocinar|prepar/, 'En la sección "Recetas" encontrarás opciones saludables con ingredientes peruanos como quinua, pescado y camote. ¡Puedes filtrar por ingrediente!'],
    [/agua|hidrat/, 'Una buena referencia es 6 a 8 vasos de agua al día, más si haces ejercicio o hace calor. En "Mi seguimiento" puedes registrar tus vasos.'],
    [/gracias|genial|perfecto/, '¡Con gusto! Si quieres un plan hecho para ti, escríbenos por WhatsApp al 964 856 778. 💚'],
  ];
  const localReply = q => {
    const t = q.toLowerCase();
    const hit = KB.find(([re]) => re.test(t));
    return hit ? hit[1] : 'Solo puedo ayudarte con la información de esta web: servicios, sedes, citas, recetas, calculadoras, plan alimenticio y blog de Nutrihouse. Para otras consultas escríbenos por WhatsApp al 964 856 778.';
  };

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
  #nbot-q{display:flex;flex-wrap:wrap;gap:6px;padding:8px 12px 0;background:var(--bg2)}
  #nbot-q button{border:1px solid var(--pk);background:var(--bg);color:var(--pk);border-radius:99px;padding:4px 10px;font:500 .75rem Poppins,sans-serif;cursor:pointer}
  #nbot form{display:flex;gap:6px;padding:10px;border-top:1px solid var(--bd);background:var(--bg)}
  #nbot input{flex:1;padding:10px 12px;border:1px solid var(--bd);border-radius:99px;font:inherit;font-size:.88rem;background:var(--bg);color:var(--tx);margin:0}
  #nbot form button{border:0;border-radius:50%;width:40px;height:40px;background:var(--pk);color:#fff;cursor:pointer;font-size:1rem}
  #nbot .nb-f{font-size:.68rem;text-align:center;color:var(--mu);padding:0 10px 8px;background:var(--bg)}`;
  document.head.appendChild(css);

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
    <form><input placeholder="Escribe tu pregunta..." aria-label="Tu mensaje" maxlength="1000" autocomplete="off"><button type="submit" aria-label="Enviar">➤</button></form>
    <div class="nb-f">Orientación general. No reemplaza una consulta con tu nutricionista.</div>`;
  document.body.append(btn, box);

  const log = box.querySelector('#nbot-log');
  const form = box.querySelector('form');
  const input = form.querySelector('input');
  const history = [];
  let busy = false;

  const esc = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const linkify = s => esc(s)
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener">$1</a>')
    .replace(/(?<![\d/])(964\s?856\s?778)/g, `<a href="${WA}" target="_blank" rel="noopener">$1</a>`);
  const add = (text, who) => {
    const d = document.createElement('div');
    d.className = 'nb-m ' + who;
    d.innerHTML = linkify(text);
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
    return d;
  };

  async function send(text) {
    text = text.trim();
    if (!text || busy) return;
    busy = true;
    add(text, 'nb-u');
    history.push({ role: 'user', content: text });
    const typing = add('Escribiendo…', 'nb-b nb-t');
    let reply;
    try {
      const r = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history.slice(-12) }),
      });
      if (!r.ok) throw new Error(r.status);
      reply = (await r.json()).reply;
    } catch (e) {
      reply = null;
    }
    if (!reply) reply = localReply(text);
    typing.remove();
    add(reply, 'nb-b');
    history.push({ role: 'assistant', content: reply });
    busy = false;
  }

  const QUICK = ['¿Cómo pido una cita?', '¿Dónde están ubicados?', '¿Atienden virtual?', 'Tips para bajar de peso'];
  const q = box.querySelector('#nbot-q');
  QUICK.forEach(t => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = t;
    b.onclick = () => { q.remove(); send(t); };
    q.appendChild(b);
  });

  let greeted = false;
  const toggle = open => {
    box.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
    if (open) {
      if (!greeted) { add('¡Hola! 👋 Soy Nutri, el asistente virtual de Nutrihouse. ¿En qué te ayudo hoy?', 'nb-b'); greeted = true; }
      input.focus();
    }
  };
  btn.onclick = () => toggle(!box.classList.contains('open'));
  box.querySelector('header button').onclick = () => toggle(false);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') toggle(false); });
  form.onsubmit = e => { e.preventDefault(); const v = input.value; input.value = ''; send(v); };
})();
