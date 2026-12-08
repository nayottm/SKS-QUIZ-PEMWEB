import { Link, useLocation } from 'react-router';

export default function TidakDitemukan() {
  const { pathname } = useLocation();
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center">
      <p className="text-4xl font-bold text-slate-300">404</p>
      <p className="mt-2 text-slate-600">
        Halaman <code>{pathname}</code> tidak ada.
      </p>
      <Link to="/" className="mt-4 inline-block text-merek underline">
        Kembali ke daftar tugas
      </Link>
    </div>
  );
}
