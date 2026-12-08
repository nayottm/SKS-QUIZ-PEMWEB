import type { Request, Response, NextFunction, RequestHandler } from 'express';

type HandlerAsync = (req: Request, res: Response, next: NextFunction) => Promise<unknown>;

// Express 4 tidak menangkap error dari fungsi async.
// Pembungkus ini meneruskan error itu ke error handler lewat next(err).
export const tangkap =
  (fn: HandlerAsync): RequestHandler =>
  (req, res, next) => {
    fn(req, res, next).catch(next);
  };
