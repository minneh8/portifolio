import { randomUUID } from 'crypto';
import { promises as fs } from 'fs';
import path from 'path';
import type { Request, Response } from 'express';
import type { ContactMessage, StoredContactMessage } from '../types';

/**
 * As mensagens ficam em backend/storage/messages.json.
 * Para usar um banco real, substitua o corpo de `saveContactMessage` por um INSERT
 * (ex.: `await pool.query('INSERT INTO contact_messages ...', [...])`).
 */
const FILE = path.resolve(__dirname, '../../storage/messages.json');

const saveContactMessage = async (data: ContactMessage): Promise<StoredContactMessage> => {
  const record: StoredContactMessage = { id: randomUUID(), receivedAt: new Date().toISOString(), ...data };
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  let all: StoredContactMessage[] = [];
  try {
    all = JSON.parse(await fs.readFile(FILE, 'utf-8')) as StoredContactMessage[];
  } catch {
    /* arquivo ainda não existe */
  }
  all.push(record);
  await fs.writeFile(FILE, JSON.stringify(all, null, 2), 'utf-8');
  console.log(`Nova mensagem de ${record.name} <${record.email}>: ${record.subject}`);
  return record;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
type Errors = Partial<Record<keyof ContactMessage, string>>;

const validate = (body: unknown): { data?: ContactMessage; errors?: Errors } => {
  const b = (body ?? {}) as Record<string, unknown>;
  const get = (k: keyof ContactMessage): string => (typeof b[k] === 'string' ? (b[k] as string).trim() : '');
  const data: ContactMessage = { name: get('name'), email: get('email'), subject: get('subject'), message: get('message') };
  const errors: Errors = {};

  if (data.name.length < 2 || data.name.length > 100) errors.name = 'Informe um nome com 2 a 100 caracteres.';
  if (!EMAIL_RE.test(data.email) || data.email.length > 150) errors.email = 'Informe um e-mail válido.';
  if (data.subject.length < 3 || data.subject.length > 150) errors.subject = 'Informe um assunto com 3 a 150 caracteres.';
  if (data.message.length < 10 || data.message.length > 2000) errors.message = 'Escreva uma mensagem com 10 a 2000 caracteres.';

  return Object.keys(errors).length ? { errors } : { data };
};

export const contactController = async (req: Request, res: Response): Promise<void> => {
  const { data, errors } = validate(req.body);
  if (!data) {
    res.status(400).json({ success: false, message: 'Dados inválidos.', errors });
    return;
  }
  const saved = await saveContactMessage(data);
  res.status(201).json({ success: true, message: 'Mensagem recebida. Obrigado pelo contato!', id: saved.id, receivedAt: saved.receivedAt });
};
