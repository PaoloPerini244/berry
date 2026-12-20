import { Kysely } from 'kysely';
import { D1Dialect } from 'kysely-d1';

/** Tablas de D1, a mano y alineadas con las migraciones de `migrations/`. */
export interface Database {
  tenants: {
    id: string;
    name: string;
    timezone: string;
    currency: string;
    cash_rounding: number;
    scale_barcode_format: 'price' | 'weight';
    cash_diff_threshold: number;
    discount_caps: string;
    created_at: string;
  };
}

export function createDb(d1: D1Database): Kysely<Database> {
  // kysely-d1 tipa D1 con @cloudflare/workers-types y el Worker con `wrangler types`: es la misma
  // clase del runtime con dos declaraciones.
  // eslint-disable-next-line @typescript-eslint/no-unsafe-class-instance-assignment
  return new Kysely<Database>({ dialect: new D1Dialect({ database: d1 }) });
}
