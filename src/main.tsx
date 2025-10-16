import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import { RouterProvider, createBrowserRouter } from 'react-router-dom'

// Cliente
import App from './App.tsx'
import Login from './Login.tsx'
import DetalhesMiniatura from './Detalhes.tsx'
import MinhasPropostas from './MinhasPropostas.tsx'
import CadCliente from './CadCliente.tsx'
import Layout from './Layout.tsx'

// Admin
import AdminLayout from './admin/AdminLayout.tsx'
import AdminLogin from './admin/AdminLogin.tsx'
import AdminDashboard from './admin/AdminDashboard.tsx'
import AdminMiniaturas from './admin/AdminMiniaturas.tsx'
import AdminNovaMiniatura from './admin/AdminNovaMiniatura.tsx'
import AdminPropostas from './admin/AdminPropostas.tsx'
import AdminClientes from './admin/AdminClientes.tsx'
import AdminCadAdmin from './admin/AdminCadAdmin.tsx'
import AdminEditarMiniatura from './admin/AdminEditarMiniatura.tsx'

const rotas = createBrowserRouter([
  // Cliente
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <App /> },
      { path: 'login', element: <Login /> },
      { path: 'detalhes/:id', element: <DetalhesMiniatura /> },
      { path: 'minhasPropostas', element: <MinhasPropostas /> },
      { path: 'cadCliente', element: <CadCliente /> },
    ],
  },

  // Login Admin (fora do layout)
  {
    path: '/admin/login',
    element: <AdminLogin />,
  },

  // Layout Admin (rota pai para todas as internas)
  {
    path: '/admin',
    element: <AdminLayout />,
    children: [
      { index: true, element: <AdminDashboard /> },
      { path: 'miniaturas', element: <AdminMiniaturas /> },
      { path: 'miniaturas/novo', element: <AdminNovaMiniatura /> },
      { path: 'miniaturas/editar/:id', element: <AdminEditarMiniatura /> },
      { path: 'propostas', element: <AdminPropostas /> },
      { path: 'clientes', element: <AdminClientes /> },
      { path: 'cadAdmin', element: <AdminCadAdmin /> },
    ],
  },

  // Fallback 404
  {
    path: '*',
    element: <div className="text-center mt-24 text-2xl">Página não encontrada</div>,
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={rotas} />
  </StrictMode>
)
