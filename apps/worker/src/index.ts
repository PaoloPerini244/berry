import { Hono } from 'hono';
import { secureHeaders } from 'hono/secure-headers';
import { sql } from 'kysely';
import { createDb } from './db.ts';

const app = new Hono<{ Bindings: Env }>().basePath('/api/v1');

app.use(secureHeaders());

/** Vivo y con D1 respondiendo. En el Hito 7 suma el estado de la outbox. */
app.get('/health', async (c) => {
  const started = Date.now();
  try {
    await sql`select 1`.execute(createDb(c.env.DB));
    return c.json({ ok: true, db: { ok: true, ms: Date.now() - started } });
  } catch (err) {
    console.error(JSON.stringify({ msg: 'health: D1 no responde', error: String(err) }));
    return c.json({ ok: false, db: { ok: false } }, 503);
  }
});

app.notFound((c) => c.json({ error: { code: 'not_found', message: 'Ruta inexistente' } }, 404));

app.onError((err, c) => {
  console.error(JSON.stringify({ msg: 'error sin manejar', path: c.req.path, error: String(err) }));
  return c.json({ error: { code: 'internal', message: 'Error interno' } }, 500);
});

export default {
  fetch: app.fetch,
  // Cron cada 5 minutos: por ahora no hace nada (outbox y catálogo llegan en el Hito 7).
  scheduled() {
    return Promise.resolve();
  },
  // Consumidor de ventas hacia Fasttrack (Hito 7): hasta entonces confirma lo que llegue.
  queue(batch) {
    batch.ackAll();
    return Promise.resolve();
  },
} satisfies ExportedHandler<Env>;
