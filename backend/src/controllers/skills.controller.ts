import type { Request, Response } from 'express';
import { getSkills } from '../data';

export const skillsController = async (_req: Request, res: Response): Promise<void> => {
  res.json(await getSkills());
};
