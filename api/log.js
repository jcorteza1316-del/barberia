// Guarda cada conversación del chatbot en Vercel Blob (almacenamiento privado).
// Requiere un Blob store PRIVADO conectado al proyecto (crea BLOB_READ_WRITE_TOKEN).
// Si el mensaje trae un PDF adjunto, el archivo original se guarda en chat-files/<sid>/<n>.pdf.
import { put } from '@vercel/blob';

const SID = /^[a-zA-Z0-9-]{8,64}$/;
const MAX_MSGS = 200;
const MAX_PDF_BYTES = 2 * 1024 * 1024;
export const filePathRe = /^chat-files\/[a-zA-Z0-9-]{8,64}\/\d{1,4}\.pdf$/;

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Método no permitido' });
  if (!process.env.BLOB_READ_WRITE_TOKEN) return res.status(503).json({ error: 'Registro no configurado' });

  const { sid, startedAt, messages, upload } = req.body || {};
  if (typeof sid !== 'string' || !SID.test(sid) || !Array.isArray(messages) || !messages.length) {
    return res.status(400).json({ error: 'Datos inválidos' });
  }

  try {
    // 1) PDF original (opcional), solo para un mensaje del visitante con adjunto
    let filePath;
    if (upload) {
      const i = Number(upload.index);
      const data = typeof upload.data === 'string' ? upload.data : '';
      const target = messages[i];
      const valid = Number.isInteger(i) && i >= 0 && i < messages.length && target && target.role === 'user' && target.file
        && data.startsWith('JVBER') && /^[A-Za-z0-9+/=]+$/.test(data) && Math.floor(data.length * 3 / 4) <= MAX_PDF_BYTES;
      if (!valid) return res.status(400).json({ error: 'PDF inválido' });
      filePath = `chat-files/${sid}/${i}.pdf`;
      await put(filePath, Buffer.from(data, 'base64'), {
        access: 'private',
        addRandomSuffix: false,
        allowOverwrite: true,
        contentType: 'application/pdf',
      });
      target.filePath = filePath;
    }

    // 2) Conversación (se sobrescribe completa en cada intercambio)
    const clean = messages.slice(-MAX_MSGS).map(m => ({
      role: m.role === 'assistant' ? 'assistant' : 'user',
      text: String(m.text || '').slice(0, 4000),
      file: m.file ? String(m.file).slice(0, 200) : undefined,
      fileText: m.fileText ? String(m.fileText).slice(0, 3000) : undefined,
      filePath: typeof m.filePath === 'string' && filePathRe.test(m.filePath) && m.filePath.startsWith(`chat-files/${sid}/`) ? m.filePath : undefined,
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

    await put(`chats/${sid}.json`, JSON.stringify(doc), {
      access: 'private',
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: 'application/json',
    });
    return res.status(200).json({ ok: true, filePath });
  } catch (err) {
    console.error('Blob put error', err);
    return res.status(500).json({ error: 'No se pudo guardar' });
  }
}
