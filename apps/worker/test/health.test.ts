import { env, exports } from 'cloudflare:workers';
import { describe, expect, it } from 'vitest';

describe('GET /api/v1/health', () => {
  it('responde con D1 y las migraciones aplicadas', async () => {
    const res = await exports.default.fetch('https://berry.test/api/v1/health');
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ ok: true, db: { ok: true } });

    const tables = await env.DB.prepare(
      "select name from sqlite_master where type = 'table' and name = 'tenants'",
    ).all();
    expect(tables.results).toHaveLength(1);
  });

  it('devuelve 404 en JSON para rutas de la API que no existen', async () => {
    const res = await exports.default.fetch('https://berry.test/api/v1/nada');
    expect(res.status).toBe(404);
    expect(await res.json()).toMatchObject({ error: { code: 'not_found' } });
  });
});
