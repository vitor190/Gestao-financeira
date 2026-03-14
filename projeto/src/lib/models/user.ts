import { query } from '../db';
import { z } from 'zod';

export const userSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  name: z.string(),
  password_hash: z.string(),
  created_at: z.date(),
  updated_at: z.date(),
});

export type DBUser = z.infer<typeof userSchema>;

export async function createUser(user: Omit<DBUser, 'created_at' | 'updated_at'>) {
  return query<DBUser>(
    `INSERT INTO users 
     (id, email, name, password_hash) 
     VALUES (?, ?, ?, ?)`,
    [user.id, user.email, user.name, user.password_hash]
  );
}

export async function getUserByEmail(email: string) {
  const users = await query<DBUser[]>(
    'SELECT * FROM users WHERE email = ?',
    [email]
  );
  return users[0];
}

export async function getUserById(id: string) {
  const users = await query<DBUser[]>(
    'SELECT * FROM users WHERE id = ?',
    [id]
  );
  return users[0];
}