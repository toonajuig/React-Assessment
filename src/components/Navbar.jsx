import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-4xl mx-auto px-6 py-4 flex justify-end gap-8">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            isActive
              ? 'font-semibold text-indigo-600'
              : 'font-medium text-slate-600 hover:text-indigo-500'
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/owner"
          className={({ isActive }) =>
            isActive
              ? 'font-semibold text-indigo-600'
              : 'font-medium text-slate-600 hover:text-indigo-500'
          }
        >
          Owner
        </NavLink>
      </div>
    </nav>
  )
}

export default Navbar
