import { Empty } from 'antd';
import { AppShell } from '../components/app-shell.tsx';

/** Pantalla de venta (Hito 3 en adelante): a pantalla completa, sin menú lateral. */
export function CajaPage() {
  return (
    <AppShell context="Caja" maxWidth={false}>
      <Empty description="La caja todavía no está lista." />
    </AppShell>
  );
}
