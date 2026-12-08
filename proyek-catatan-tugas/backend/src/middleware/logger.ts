import type { Request, Response, NextFunction } from 'express';

export function logger(req: Request, res: Response, next: NextFunction) {
  const mulai = Date.now();
  res.on('finish', () => {
    const lama = Date.now() - mulai;
    console.log(`${req.method} ${req.originalUrl} -> ${res.statusCode} (${lama} ms)`);
  });
  next();
}
