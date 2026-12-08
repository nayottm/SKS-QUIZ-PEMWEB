import { useState } from 'react';

export default function FormTugas({ onTambah }) {
  const [judul, setJudul] = useState('');
  const [kategori, setKategori] = useState('');
  const [menyimpan, setMenyimpan] = useState(false);
  const [error, setError] = useState(null);

  async function kirim(e) {
    e.preventDefault();
    if (!judul.trim()) {
      setError('Judul tidak boleh kosong');
      return;
    }
    setMenyimpan(true);
    setError(null);
    try {
      await onTambah({ judul, kategori });
      setJudul('');
      setKategori('');
    } catch (err) {
      setError(err.message);
    } finally {
      setMenyimpan(false);
    }
  }

  return (
    <form onSubmit={kirim} className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
      <div className="flex flex-col gap-2 md:flex-row">
        <input
          value={judul}
          onChange={(e) => setJudul(e.target.value)}
          placeholder="Tugas baru, misalnya: laporan Prisma"
          aria-label="Judul tugas"
          className="flex-1 rounded-lg border border-slate-300 px-3 py-2 focus:border-merek focus:outline-none focus:ring-2 focus:ring-merek/30"
        />
        <input
          value={kategori}
          onChange={(e) => setKategori(e.target.value)}
          placeholder="Kategori"
          aria-label="Kategori"
          className="rounded-lg border border-slate-300 px-3 py-2 focus:border-merek focus:outline-none focus:ring-2 focus:ring-merek/30 md:w-36"
        />
        <button
          disabled={menyimpan}
          className="rounded-lg bg-merek px-4 py-2 font-semibold text-white hover:opacity-90 disabled:opacity-50"
        >
          {menyimpan ? 'Menyimpan…' : 'Tambah'}
        </button>
      </div>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
    </form>
  );
}
