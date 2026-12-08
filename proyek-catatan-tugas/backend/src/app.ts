import express from 'express';
import cors from 'cors';
import type { Request, Response, NextFunction } from 'express';
import { logger } from './middleware/logger.js';
import { tugasRouter } from './routes/tugas.js';

export const app = express();

// middleware global: berjalan untuk setiap request, sesuai urutan
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());
app.use(logger);

app.get('/api/halo', (req, res) => {
  res.json({ pesan: 'Server Catatan Tugas berjalan' });
});

app.use('/api/tugas', tugasRouter);

// tidak ada route yang cocok
app.use((req, res) => {
  res.status(404).json({ error: `Cannot ${req.method} ${req.originalUrl}` });
});

// error handler: empat parameter, dipasang paling akhir
app.use((err: unknown, req: Request, res: Response, next: NextFunction) => {
  if (err instanceof SyntaxError) {
    return res.status(400).json({ error: 'Body bukan JSON yang valid' });
  }
  console.error(err);
  res.status(500).json({ error: 'Terjadi kesalahan di server' });
});
