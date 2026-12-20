import { AppstoreOutlined, HomeOutlined } from '@ant-design/icons';
import { Empty, Typography } from 'antd';
import { useLocation, useNavigate } from 'react-router';
import { AppShell } from '../components/app-shell.tsx';

/** Panel de gestión: el menú crece con cada hito (catálogo, turnos, reportes…). */
export function PanelPage() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (
    <AppShell
      context="Panel"
      nav={{
        items: [
          { key: '/panel', icon: <HomeOutlined />, label: 'Inicio' },
          { key: '/caja', icon: <AppstoreOutlined />, label: 'Ir a la caja' },
        ],
        selectedKey: pathname,
        onSelect: (key) => void navigate(key),
      }}
    >
      <Typography.Title level={3}>Panel</Typography.Title>
      <Empty description="Todavía no hay nada para gestionar." />
    </AppShell>
  );
}
