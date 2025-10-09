import Titulo from './components/Titulo.tsx'
import { Link, Outlet } from 'react-router-dom'
import { LuLockKeyhole } from "react-icons/lu"
import { Toaster } from 'sonner'

export default function Layout() {
  return (
    <>
      <Titulo />
      <Outlet />
      <div className="flex justify-end mt-10 mr-8">
         <Link to="/admin" className="text-gray-600 hover:text-gray-900 transition-colors">
            <LuLockKeyhole />
         </Link>
      </div>   
      <Toaster richColors position="top-center" />
    </>
  )
}
