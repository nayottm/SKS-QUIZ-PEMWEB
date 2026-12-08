export default function Tentang() {
  return (
    <div className="space-y-3 rounded-2xl bg-white p-6 text-slate-700 shadow-sm ring-1 ring-slate-200">
      <h2 className="text-xl font-bold text-slate-800">Tentang aplikasi</h2>
      <p>
        Catatan Tugas adalah proyek latihan full-stack: React, React Router, dan Tailwind di
        frontend; Express, Prisma, dan PostgreSQL di backend.
      </p>
      <p className="text-sm text-slate-500">
        Halaman ini tidak memanggil API, jadi tetap tampil walaupun server mati.
      </p>
    </div>
  );
}
