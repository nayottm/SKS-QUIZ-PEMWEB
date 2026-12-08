import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import { api } from '../api.js';
import FormTugas from '../components/FormTugas.jsx';
import TugasItem from '../components/TugasItem.jsx';

const FILTER = [
  { nilai: 'semua', label: 'Semua' },
  { nilai: 'aktif', label: 'Belum selesai' },
  { nilai: 'selesai', label: 'Selesai' },
];

export default function DaftarTugas() {
  const [daftar, setDaftar] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pesan, setPesan] = useState(null);
  const [params, setParams] = useSearchParams();
  const status = params.get('status') ?? 'semua';

  // muat ulang setiap filter di URL berubah
  useEffect(() => {
    let batal = false;
    setLoading(true);
    setError(null);
    api
      .daftar(status === 'semua' ? {} : { status })
      .then((data) => {
        if (!batal) setDaftar(data);
      })
      .catch((err) => {
        if (!batal) setError(err.message);
      })
      .finally(() => {
        if (!batal) setLoading(false);
      });
    return () => {
      batal = true;
    };
  }, [status]);

  async function tambah(data) {
    const baru = await api.tambah(data);
    setDaftar((lama) => [baru, ...lama]);
  }

  async function toggle(tugas) {
    const hasil = await api.ubah(tugas.id, {
      judul: tugas.judul,
      catatan: tugas.catatan,
      kategori: tugas.kategori?.nama ?? null,
      selesai: !tugas.selesai,
    });
    setDaftar((lama) => lama.map((t) => (t.id === hasil.id ? hasil : t)));
  }

  async function hapus(id) {
    if (!confirm('Hapus tugas ini?')) return;
    await api.hapus(id);
    setDaftar((lama) => lama.filter((t) => t.id !== id));
  }

  // aksi dari tombol: tampilkan pesan jika gagal, daftar tetap terlihat
  async function jalankan(aksi) {
    setPesan(null);
    try {
      await aksi();
    } catch (err) {
      setPesan(err.message);
    }
  }

  const sisa = daftar.filter((t) => !t.selesai).length;

  return (
    <section className="space-y-6">
      <FormTugas onTambah={tambah} />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-1 rounded-full bg-slate-200 p-1">
          {FILTER.map((f) => (
            <button
              key={f.nilai}
              onClick={() => setParams(f.nilai === 'semua' ? {} : { status: f.nilai })}
              className={`rounded-full px-3 py-1 text-sm font-medium ${
                status === f.nilai ? 'bg-white shadow' : 'text-slate-600'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <p className="text-sm text-slate-500">{sisa} belum selesai</p>
      </div>

      {pesan && (
        <p className="rounded-lg bg-red-50 px-4 py-2 text-sm text-red-700">{pesan}</p>
      )}

      {loading ? (
        <p className="text-slate-500">Memuat tugas…</p>
      ) : error ? (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
          Gagal memuat: {error}. Pastikan server di port 3000 berjalan.
        </div>
      ) : daftar.length === 0 ? (
        <p className="rounded-lg border border-dashed border-slate-300 p-8 text-center text-slate-500">
          Belum ada tugas. Tulis satu di atas.
        </p>
      ) : (
        <ul className="space-y-2">
          {daftar.map((t) => (
            <TugasItem
              key={t.id}
              tugas={t}
              onToggle={() => jalankan(() => toggle(t))}
              onHapus={() => jalankan(() => hapus(t.id))}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
