/**
 * El dinero viaja y se guarda en centavos enteros (nunca en decimales de punto flotante). Esto lo
 * muestra en pesos con el formato argentino: 125000 → «$ 1.250,00».
 */
export function formatCents(cents: number): string {
  if (!Number.isSafeInteger(cents))
    throw new RangeError('El monto tiene que ser un entero en centavos');
  return new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS' }).format(cents / 100);
}
