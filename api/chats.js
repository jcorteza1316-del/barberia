// API privada para el panel admin.html: lista, lee y borra conversaciones guardadas.
// Protegida con la variable de entorno ADMIN_PASSWORD (cabecera x-admin-key).
import { list, get, del } from '@vercel/blob';
import { timingSafeEqual } from 'node:crypto';

const SID = /^[a-zA-Z0-9-]{8,64}$/;

const authorized = req => {
  const pass = process.env.ADMIN_PASSWORD || '';
  const key = String(req.headers['x-admin-key'] || '');
  if (!pass || key.length !== pass.length) return false;
  return timingSafeEqual(Buffer.from(key), Buffer.from(pass));
};

const readChat = async pathname => {
  const r = await get(pathname, { access: 'private', useCache: false });
  if (!r || r.statusCode !== 200) return null;
  return JSON.parse(await new Response(r.stream).text());
};

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (!process.env.ADMIN_PASSWORD) return res.status(503).json({ error: 'Falta configurar ADMIN_PASSWORD en Vercel' });
  if (!authorized(req)) return res.status(401).json({ error: 'Contraseña incorrecta' });
  if (!process.env.BLOB_READ_WRITE_TOKEN) return res.status(503).json({ error: 'Falta conectar el Blob store en Vercel' });

  const id = typeof req.query.id === 'string' ? req.query.id : '';
  if (id && !SID.test(id)) return res.status(400).json({ error: 'Id inválido' });

  try {
    if (req.method === 'DELETE' && id) {
      await del(`chats/${id}.json`);
      return res.status(200).json({ ok: true });
    }
    if (req.method !== 'GET') return res.status(405).json({ error: 'Método no permitido' });

    if (id) {
      const chat = await readChat(`chats/${id}.json`);
      return chat ? res.status(200).json(chat) : res.status(404).json({ error: 'No encontrado' });
    }

    // Listado completo con resumen (las conversaciones son archivos pequeños)
    const blobs = [];
    let cursor;
    do {
      const page = await list({ prefix: 'chats/', cursor, limit: 1000 });
      blobs.push(...page.blobs);
      cursor = page.hasMore ? page.cursor : undefined;
    } while (cursor);

    const full = req.query.full === '1';
    const items = [];
    for (let i = 0; i < blobs.length; i += 20) {
      const chunk = await Promise.all(blobs.slice(i, i + 20).map(async b => {
        try {
          const c = await readChat(b.pathname);
          if (!c) return null;
          if (full) return c;
          const first = c.messages.find(m => m.role === 'user');
          return {
            id: c.id,
            startedAt: c.startedAt,
            updatedAt: c.updatedAt,
            count: c.count,
            files: c.messages.filter(m => m.file).length,
            first: first ? (first.file ? '📄 ' + first.file + ' ' : '') + first.text.slice(0, 120) : '',
          };
        } catch (e) {
          return null;
        }
      }));
      items.push(...chunk.filter(Boolean));
    }
    items.sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)));
    return res.status(200).json({ total: items.length, items });
  } catch (err) {
    console.error('Blob error', err);
    return res.status(500).json({ error: 'Error leyendo las conversaciones' });
  }
}
