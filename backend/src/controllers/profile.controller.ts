import type { Request, Response } from 'express';
import { getProfile } from '../data';

export const health = (_req: Request, res: Response): void => {
  res.json({ status: 'ok', uptime: Math.round(process.uptime()), timestamp: new Date().toISOString() });
};

export const profileController = async (_req: Request, res: Response): Promise<void> => {
  res.json(await getProfile());
};
