import Titulo from './components/Titulo.tsx'
import { Link, Outlet } from 'react-router-dom'
import { LuLockKeyhole } from "react-icons/lu"
import { Toaster } from 'sonner'

export default function Layout() {
  return (
    <>
      <Titulo />
      <Outlet />
      <Link to="/admin" style={{ float: 'right', marginRight: 20 }}>
        <LuLockKeyhole />
      </Link>      
      <Toaster richColors position="top-center" />
    </>
  )
}
