import cors from 'cors';
import type { ErrorRequestHandler, NextFunction, Request, RequestHandler, Response } from 'express';

/** Erro com status HTTP, para lançar de qualquer controller. */
export class HttpError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

/**
 * CORS: libera o front-end aberto por Live Server (5500), Vite (5173), pelo próprio
 * Express (3333) e também via file:// (origin "null").
 * Em produção, defina CORS_ORIGIN="https://seu-dominio.com" (separe vários por vírgula).
 */
const allowed = (
  process.env.CORS_ORIGIN ??
  'http://localhost:5500,http://127.0.0.1:5500,http://localhost:5173,http://localhost:3333,http://127.0.0.1:3333'
)
  .split(',')
  .map((o) => o.trim());

export const corsMiddleware: RequestHandler = cors({
  origin: (origin, cb) => cb(null, !origin || origin === 'null' || allowed.includes(origin)),
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type'],
});

/** Logger simples: método, rota, status e duração. */
export const requestLogger: RequestHandler = (req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl} -> ${res.statusCode} (${Date.now() - start}ms)`);
  });
  next();
};

/** 404 em formato JSON para rotas /api inexistentes. */
export const notFound: RequestHandler = (req, _res, next) => {
  next(new HttpError(404, `Rota não encontrada: ${req.method} ${req.originalUrl}`));
};

/** Tratamento global de erros. Precisa ter 4 parâmetros para o Express reconhecê-lo. */
export const errorHandler: ErrorRequestHandler = (err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof HttpError) {
    res.status(err.status).json({ success: false, message: err.message });
    return;
  }
  // JSON inválido enviado ao express.json()
  if (err instanceof SyntaxError && 'body' in err) {
    res.status(400).json({ success: false, message: 'JSON inválido no corpo da requisição.' });
    return;
  }
  console.error(err);
  res.status(500).json({ success: false, message: 'Erro interno do servidor.' });
};
