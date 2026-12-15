// Guarda cada conversación del chatbot en Vercel Blob (almacenamiento privado).
// Requiere un Blob store PRIVADO conectado al proyecto (crea BLOB_READ_WRITE_TOKEN).
import { put } from '@vercel/blob';

const SID = /^[a-zA-Z0-9-]{8,64}$/;
const MAX_MSGS = 200;

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Método no permitido' });
  if (!process.env.BLOB_READ_WRITE_TOKEN) return res.status(503).json({ error: 'Registro no configurado' });

  const { sid, startedAt, messages } = req.body || {};
  if (typeof sid !== 'string' || !SID.test(sid) || !Array.isArray(messages) || !messages.length) {
    return res.status(400).json({ error: 'Datos inválidos' });
  }

  const clean = messages.slice(-MAX_MSGS).map(m => ({
    role: m.role === 'assistant' ? 'assistant' : 'user',
    text: String(m.text || '').slice(0, 4000),
    file: m.file ? String(m.file).slice(0, 200) : undefined,
    fileText: m.fileText ? String(m.fileText).slice(0, 3000) : undefined,
    mode: m.mode === 'ia' || m.mode === 'local' ? m.mode : undefined,
    at: typeof m.at === 'string' ? m.at.slice(0, 40) : undefined,
  }));

  const doc = {
    id: sid,
    startedAt: typeof startedAt === 'string' ? startedAt.slice(0, 40) : clean[0].at,
    updatedAt: new Date().toISOString(),
    count: clean.length,
    messages: clean,
  };

  try {
    await put(`chats/${sid}.json`, JSON.stringify(doc), {
      access: 'private',
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: 'application/json',
    });
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Blob put error', err);
    return res.status(500).json({ error: 'No se pudo guardar' });
  }
}
