const API = 'http://localhost:3000/api';

// satu fungsi untuk semua request: kirim JSON, periksa res.ok, kembalikan data
async function request(path, options = {}) {
  const res = await fetch(`${API}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options.headers },
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(data?.error ?? `HTTP ${res.status}`);
  }
  return data;
}

export const api = {
  daftar: (params = {}) => request(`/tugas?${new URLSearchParams(params)}`),
  ambil: (id) => request(`/tugas/${id}`),
  tambah: (data) => request('/tugas', { method: 'POST', body: JSON.stringify(data) }),
  ubah: (id, data) => request(`/tugas/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  hapus: (id) => request(`/tugas/${id}`, { method: 'DELETE' }),
};
