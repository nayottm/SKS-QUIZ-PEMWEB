import { Router } from 'express';
import { getSemua, getSatu, buat, ubah, hapus } from '../controllers/tugasController.js';
import { cekId, validasiTugas } from '../middleware/validasiTugas.js';
import { tangkap } from '../lib/tangkap.js';

export const tugasRouter = Router();

// semua path di sini diawali /api/tugas (lihat app.ts)
tugasRouter.get('/', tangkap(getSemua));
tugasRouter.get('/:id', cekId, tangkap(getSatu));
tugasRouter.post('/', validasiTugas, tangkap(buat));
tugasRouter.put('/:id', cekId, validasiTugas, tangkap(ubah));
tugasRouter.delete('/:id', cekId, tangkap(hapus));
