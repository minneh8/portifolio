import type { Request, Response } from 'express';
import { getProjects } from '../data';

/** Ignora maiúsculas e acentos: "finalizado" == "Finalizado". */
const norm = (s: string): string => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

const first = (v: unknown): string | undefined => (typeof v === 'string' && v.trim() ? v : undefined);

/**
 * GET /api/projects
 *   ?tech=Python        -> projetos cuja stack contém "Python"
 *   ?status=Finalizado  -> filtra por status
 *   ?category=IA & ML   -> filtra por categoria dos botões do front-end
 * Os filtros podem ser combinados.
 */
export const projectsController = async (req: Request, res: Response): Promise<void> => {
  const tech = first(req.query.tech);
  const status = first(req.query.status);
  const category = first(req.query.category);

  let list = await getProjects();
  if (tech) list = list.filter((p) => p.stack.some((s) => norm(s).includes(norm(tech))));
  if (status) list = list.filter((p) => norm(p.status) === norm(status));
  if (category) list = list.filter((p) => p.categories.some((c) => norm(c) === norm(category)));

  res.json(list);
};
