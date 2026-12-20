-- Negocios: cada fila es un cliente de Berry. Todas las tablas que vienen llevan tenant_id.
CREATE TABLE tenants (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL CHECK (length(name) BETWEEN 1 AND 120),
  timezone TEXT NOT NULL DEFAULT 'America/Argentina/Buenos_Aires',
  currency TEXT NOT NULL DEFAULT 'ARS' CHECK (length(currency) = 3),
  -- Redondeo del efectivo en centavos (0 = sin redondeo, 1000 = a los $10).
  cash_rounding INTEGER NOT NULL DEFAULT 0 CHECK (cash_rounding >= 0),
  -- Códigos de balanza: el importe embebido es precio o peso.
  scale_barcode_format TEXT NOT NULL DEFAULT 'price' CHECK (scale_barcode_format IN ('price', 'weight')),
  -- Diferencia de arqueo (en centavos) a partir de la cual el cierre pide revisión.
  cash_diff_threshold INTEGER NOT NULL DEFAULT 0 CHECK (cash_diff_threshold >= 0),
  -- Topes de descuento por rol, en puntos básicos: {"cashier": 500, "manager": 2000}.
  discount_caps TEXT NOT NULL DEFAULT '{}' CHECK (json_valid(discount_caps)),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
) STRICT;
