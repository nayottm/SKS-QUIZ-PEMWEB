import { NavLink, Outlet } from 'react-router';

// NavLink memberi isActive; nama kelas ditulis lengkap agar dibuat Tailwind
const kelasMenu = ({ isActive }) =>
  `rounded-full px-4 py-1.5 text-sm font-semibold transition ${
    isActive ? 'bg-merek text-white' : 'text-slate-600 hover:bg-slate-200'
  }`;

export default function Layout() {
  return (
    <div className="mx-auto min-h-screen max-w-2xl px-4 py-6 md:py-10">
      <header className="mb-6 flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-slate-800">Catatan Tugas</h1>
        <nav className="flex gap-1">
          <NavLink to="/" end className={kelasMenu}>
            Tugas
          </NavLink>
          <NavLink to="/tentang" className={kelasMenu}>
            Tentang
          </NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
