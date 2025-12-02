import { Account } from '@/storefront/types/accounts';
import fs from 'node:fs';
import path, { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const ACCOUNT_FILE_PATH = path.resolve(
  dirname(fileURLToPath(import.meta.url)),
  '../data',
  'accounts.json',
);

const readFileAsync = promisify(fs.readFile);

export async function loadAccounts() {
  try {
    const accounts = await readFileAsync(ACCOUNT_FILE_PATH, 'utf8');
    return JSON.parse(accounts) as Account[];
  } catch {
    return [] as Account[];
  }
}
