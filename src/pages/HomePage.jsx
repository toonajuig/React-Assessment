import { useState } from 'react'
import UserSection from '../components/UserSection'
import AdminSection from '../components/AdminSection'

function HomePage() {
  const [activeSection, setActiveSection] = useState('user')

  return (
    <main className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold tracking-tight text-slate-900 text-center mb-10">
        Generation Thailand<br />React - Assessment
      </h1>

      <div className="flex justify-center gap-4 mb-8">
        <button
          onClick={() => setActiveSection('user')}
          className={
            activeSection === 'user'
              ? 'px-6 py-2 rounded-full font-semibold bg-indigo-600 text-white shadow-sm'
              : 'px-6 py-2 rounded-full font-medium border border-slate-300 text-slate-700 hover:border-indigo-400 hover:text-indigo-500'
          }
        >
          User Home Section
        </button>
        <button
          onClick={() => setActiveSection('admin')}
          className={
            activeSection === 'admin'
              ? 'px-6 py-2 rounded-full font-semibold bg-indigo-600 text-white shadow-sm'
              : 'px-6 py-2 rounded-full font-medium border border-slate-300 text-slate-700 hover:border-indigo-400 hover:text-indigo-500'
          }
        >
          Admin Home Section
        </button>
      </div>

      {activeSection === 'user' && <UserSection />}
      {activeSection === 'admin' && <AdminSection />}
    </main>
  )
}

export default HomePage
