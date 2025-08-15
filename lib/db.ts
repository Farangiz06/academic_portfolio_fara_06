
import { promises as fs } from 'fs';
import path from 'path';

const dataDir = path.join(process.cwd(), 'data');

export async function readJSON<T=any>(file: string): Promise<T> {
  const p = path.join(dataDir, file);
  const raw = await fs.readFile(p, 'utf-8');
  return JSON.parse(raw);
}
export async function writeJSON(file: string, data: any) {
  const p = path.join(dataDir, file);
  await fs.writeFile(p, JSON.stringify(data, null, 2), 'utf-8');
}
