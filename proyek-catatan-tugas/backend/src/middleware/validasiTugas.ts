import type { Request, Response, NextFunction } from 'express';

// dipakai di semua route yang punya :id
export function cekId(req: Request, res: Response, next: NextFunction) {
  if (!Number.isInteger(Number(req.params.id))) {
    return res.status(400).json({ error: 'id harus berupa angka bulat' });
  }
  next();
}

// dipakai di POST dan PUT, sebelum controller
export function validasiTugas(req: Request, res: Response, next: NextFunction) {
  const { judul, catatan, selesai, kategori } = req.body ?? {};

  if (typeof judul !== 'string' || judul.trim() === '') {
    return res.status(400).json({ error: 'Judul wajib diisi' });
  }
  if (judul.length > 100) {
    return res.status(400).json({ error: 'Judul maksimal 100 karakter' });
  }
  if (catatan != null && typeof catatan !== 'string') {
    return res.status(400).json({ error: 'Catatan harus berupa teks' });
  }
  if (selesai !== undefined && typeof selesai !== 'boolean') {
    return res.status(400).json({ error: 'Selesai harus true atau false' });
  }
  if (kategori != null && typeof kategori !== 'string') {
    return res.status(400).json({ error: 'Kategori harus berupa teks' });
  }
  next();
}
