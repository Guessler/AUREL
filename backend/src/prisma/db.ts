import 'dotenv/config';
import { readFileSync } from 'node:fs';
import postgres from '@prisma/orm-postgres/runtime';
import { contractFromJson } from '@prisma/orm-postgres/static';
import type { Contract } from '../../prisma/schema.d.js';

const contractJson = JSON.parse(
  readFileSync(new URL('../../prisma/schema.json', import.meta.url), 'utf8'),
);

export const contract = contractFromJson<Contract>(contractJson);

export const db = postgres({
  contract,
  url: process.env['DATABASE_URL']!,
});
