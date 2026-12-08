import { Link } from 'react-router';

// nama kelas ditulis lengkap agar Tailwind membuat CSS-nya
const WARNA_KATEGORI = [
  'bg-sky-100 text-sky-700',
  'bg-amber-100 text-amber-700',
  'bg-emerald-100 text-emerald-700',
  'bg-rose-100 text-rose-700',
];

export default function TugasItem({ tugas, onToggle, onHapus }) {
  const warna = tugas.kategori
    ? WARNA_KATEGORI[tugas.kategori.id % WARNA_KATEGORI.length]
    : '';

  return (
    <li className="flex items-center gap-3 rounded-xl bg-white p-3 shadow-sm ring-1 ring-slate-200">
      <input
        type="checkbox"
        checked={tugas.selesai}
        onChange={onToggle}
        aria-label={`Tandai "${tugas.judul}" selesai`}
        className="size-5 accent-merek"
      />
      <Link
        to={`/tugas/${tugas.id}`}
        className={`flex-1 truncate hover:underline ${
          tugas.selesai ? 'text-slate-400 line-through' : 'text-slate-800'
        }`}
      >
        {tugas.judul}
      </Link>
      {tugas.kategori && (
        <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${warna}`}>
          {tugas.kategori.nama}
        </span>
      )}
      <button
        onClick={onHapus}
        className="rounded-lg px-2 py-1 text-sm text-slate-400 hover:bg-red-50 hover:text-red-600"
      >
        Hapus
      </button>
    </li>
  );
}
