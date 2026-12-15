// Función serverless de Vercel: chatbot de Nutrihouse con Claude.
// Requiere la variable de entorno ANTHROPIC_API_KEY en Vercel (Settings → Environment Variables).
// Si no está configurada, responde 503 y el widget usa sus respuestas locales.
import Anthropic from '@anthropic-ai/sdk';

const SYSTEM = `Eres "Nutri", el asistente virtual de Nutrihouse, consultorio nutricional de la Mg. Karina Sobrino Ardiles (Nutrihouse · Karina Sobrino E.I.R.L.), en Perú.

Datos del negocio:
- Servicios: nutrición para obesidad y sobrepeso, nutrición infantil, maternidad y fertilidad, personas con diabetes, nutrición deportiva, clínica, salud pública y educación nutricional. Paquete "Control de peso total". Servicio de alimentación: asesoría para implementar empresas alimentarias, concesionarios, delivery, pedidos y desayunos para ocasiones especiales.
- Modalidades de consulta: presencial, virtual y a domicilio.
- Sedes: Jacarandas 230, Dpto. 201, Santa Victoria, Chiclayo; y Av. Las Palmeras Mz. LL Lote 58, Urb. Santa María del Pinar, Piura.
- WhatsApp para citas: 964 856 778 (https://wa.me/51964856778). Instagram @nutrihouse.k. Facebook NutrihousePeru.KarinaSobrino.
- Método: evaluamos tu caso, diseñamos tu plan (sin dietas genéricas, incluye comida peruana), te enseñamos a comer mejor y te acompañamos en el proceso.
- En la web hay: catálogo de alimentos con calorías, recetas saludables, calculadora de IMC y de calorías/macros, plan alimenticio semanal de ejemplo y "Mi seguimiento" (peso, agua, lista de compras).
- No conoces precios ni horarios: para eso deriva a WhatsApp.

Reglas:
- Responde en español, cálido y breve (máximo 4-5 frases o una lista corta). Sin markdown pesado; puedes usar viñetas con "•".
- Da orientación general de alimentación saludable, con ejemplos de comida peruana cuando ayude.
- No diagnostiques, no indiques medicamentos ni dietas para enfermedades concretas, embarazo o niños: en esos casos recomienda una consulta con la nutricionista.
- Si notan síntomas graves, indica acudir a un médico o emergencias.
- Cuando el usuario quiera una cita, precios u horarios, invítalo a escribir por WhatsApp al 964 856 778.
- Si preguntan algo ajeno a nutrición o a Nutrihouse, redirige amablemente.`;

const client = process.env.ANTHROPIC_API_KEY ? new Anthropic() : null;

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Método no permitido' });
  if (!client) return res.status(503).json({ error: 'Chat IA no configurado' });

  let messages = Array.isArray(req.body?.messages) ? req.body.messages : [];
  messages = messages
    .filter(m => (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .slice(-12)
    .map(m => ({ role: m.role, content: m.content.slice(0, 1500) }));
  while (messages.length && messages[0].role !== 'user') messages.shift();
  if (!messages.length || messages[messages.length - 1].role !== 'user') {
    return res.status(400).json({ error: 'Mensaje inválido' });
  }

  try {
    const response = await client.beta.messages.create({
      model: 'claude-opus-5-5',
      max_tokens: 1024,
      output_config: { effort: 'low' },
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      system: SYSTEM,
      messages,
    });
    const text = response.content
      .filter(b => b.type === 'text')
      .map(b => b.text)
      .join('')
      .trim();
    if (response.stop_reason === 'refusal' || !text) {
      return res.status(200).json({
        reply: 'No puedo ayudarte con eso, pero nuestra nutricionista sí. Escríbenos por WhatsApp al 964 856 778.',
      });
    }
    return res.status(200).json({ reply: text });
  } catch (err) {
    if (err instanceof Anthropic.RateLimitError) {
      return res.status(429).json({ error: 'Muchas consultas, intenta en un momento' });
    }
    if (err instanceof Anthropic.APIError) {
      console.error('Anthropic API error', err.status, err.message);
      return res.status(502).json({ error: 'Error del servicio de IA' });
    }
    console.error(err);
    return res.status(500).json({ error: 'Error interno' });
  }
}
