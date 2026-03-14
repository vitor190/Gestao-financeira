import { query, transaction } from '../db';

export interface DBTransaction {
  id: string;
  description: string;
  amount: number;
  date: string;
  type: 'income' | 'expense';
  user_id: string;
  created_at: Date;
  updated_at: Date;
}

export async function createTransaction(data: Omit<DBTransaction, 'created_at' | 'updated_at'>) {
  return query<DBTransaction>(
    `INSERT INTO transactions 
     (id, description, amount, date, type, user_id) 
     VALUES (?, ?, ?, ?, ?, ?)`,
    [data.id, data.description, data.amount, data.date, data.type, data.user_id]
  );
}

export async function updateTransaction(
  id: string,
  userId: string,
  data: Partial<Omit<DBTransaction, 'id' | 'user_id' | 'created_at' | 'updated_at'>>
) {
  const updates = Object.entries(data)
    .map(([key]) => `${key} = ?`)
    .join(', ');

  return query<DBTransaction>(
    `UPDATE transactions 
     SET ${updates} 
     WHERE id = ? AND user_id = ?`,
    [...Object.values(data), id, userId]
  );
}

export async function deleteTransaction(id: string, userId: string) {
  return query(
    `DELETE FROM transactions 
     WHERE id = ? AND user_id = ?`,
    [id, userId]
  );
}

export async function getTransactionsByUser(userId: string) {
  return query<DBTransaction[]>(
    `SELECT * FROM transactions 
     WHERE user_id = ? 
     ORDER BY date DESC`,
    [userId]
  );
}