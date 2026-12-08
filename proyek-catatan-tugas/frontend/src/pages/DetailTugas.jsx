import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { api } from '../api.js';

export default function DetailTugas() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [tugas, setTugas] = useState(null);
  const [catatan, setCatatan] = useState('');
  const [status, setStatus] = useState('memuat'); // memuat | siap | gagal
  const [pesan, setPesan] = useState('');

  // id berubah (pindah ke tugas lain) -> muat ulang
  useEffect(() => {
    setStatus('memuat');
    api
      .ambil(id)
      .then((data) => {
        setTugas(data);
        setCatatan(data.catatan ?? '');
        setStatus('siap');
      })
      .catch((err) => {
        setPesan(err.message);
        setStatus('gagal');
      });
  }, [id]);

  async function simpan(e) {
    e.preventDefault();
    try {
      const hasil = await api.ubah(tugas.id, {
        judul: tugas.judul,
        catatan,
        selesai: tugas.selesai,
        kategori: tugas.kategori?.nama ?? null,
      });
      setTugas(hasil);
      setPesan('Catatan tersimpan');
    } catch (err) {
      setPesan(err.message);
    }
  }

  async function hapus() {
    if (!confirm('Hapus tugas ini?')) return;
    try {
      await api.hapus(tugas.id);
      navigate('/', { replace: true });
    } catch (err) {
      setPesan(err.message);
    }
  }

  if (status === 'memuat') return <p className="text-slate-500">Memuat…</p>;

  if (status === 'gagal') {
    return (
      <div className="space-y-3">
        <p className="rounded-lg bg-red-50 p-4 text-red-700">{pesan}</p>
        <Link to="/" className="text-merek underline">
          Kembali ke daftar
        </Link>
      </div>
    );
  }

  return (
    <article className="space-y-4 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
      <Link to="/" className="text-sm text-merek hover:underline">
        Semua tugas
      </Link>
      <h2
        className={`text-xl font-bold ${
          tugas.selesai ? 'text-slate-400 line-through' : 'text-slate-800'
        }`}
      >
        {tugas.judul}
      </h2>
      <p className="text-sm text-slate-500">
        Dibuat {new Date(tugas.dibuat).toLocaleString('id-ID')}
        {tugas.kategori && `, kategori ${tugas.kategori.nama}`}
      </p>

      <form onSubmit={simpan} className="space-y-2">
        <label htmlFor="catatan" className="block text-sm font-semibold text-slate-700">
          Catatan harian
        </label>
        <textarea
          id="catatan"
          rows={6}
          value={catatan}
          onChange={(e) => setCatatan(e.target.value)}
          placeholder="Tulis progres, kendala, atau link referensi…"
          className="w-full rounded-lg border border-slate-300 p-3 focus:outline-none focus:ring-2 focus:ring-merek/30"
        />
        <div className="flex flex-wrap items-center gap-2">
          <button className="rounded-lg bg-merek px-4 py-2 font-semibold text-white hover:opacity-90">
            Simpan catatan
          </button>
          <button
            type="button"
            onClick={hapus}
            className="rounded-lg px-4 py-2 font-semibold text-red-600 hover:bg-red-50"
          >
            Hapus tugas
          </button>
          {pesan && <span className="text-sm text-slate-500">{pesan}</span>}
        </div>
      </form>
    </article>
  );
}
