import { format } from 'date-fns';
import { PencilIcon, TrashIcon, TrendingUp, TrendingDown } from 'lucide-react';
import { Transaction, useStore } from '../lib/store';

interface TransactionListProps {
  type: 'income' | 'expense';
  onEdit: (transaction: Transaction) => void;
  transactions: Transaction[];
}

export function TransactionList({ type, onEdit, transactions }: TransactionListProps) {
  const deleteTransaction = useStore((state) => state.deleteTransaction);

  return (
    <div className="card">
      <div className="border-b border-gray-200 bg-gray-50 p-4">
        <h2 className="flex items-center text-lg font-semibold text-gray-900">
          {type === 'income' ? (
            <TrendingUp className="mr-2 h-5 w-5 text-green-500" />
          ) : (
            <TrendingDown className="mr-2 h-5 w-5 text-red-500" />
          )}
          {type === 'income' ? 'Income' : 'Expenses'}
        </h2>
      </div>
      
      <div className="divide-y divide-gray-100 p-4">
        {transactions.map((transaction) => (
          <div
            key={transaction.id}
            className="transaction-item group"
          >
            <div className="flex-1">
              <p className="font-medium text-gray-900">{transaction.description}</p>
              <p className="text-sm text-gray-500">
                {format(new Date(transaction.date), 'PPP')}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <span
                className={`transaction-amount ${
                  type === 'income' ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {type === 'income' ? '+' : '-'}${transaction.amount.toFixed(2)}
              </span>
              <div className="flex items-center gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                <button
                  onClick={() => onEdit(transaction)}
                  className="rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-blue-600"
                >
                  <PencilIcon className="h-4 w-4" />
                </button>
                <button
                  onClick={() => deleteTransaction(transaction.id)}
                  className="rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-red-600"
                >
                  <TrashIcon className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
        {transactions.length === 0 && (
          <p className="py-8 text-center text-sm text-gray-500">
            No {type === 'income' ? 'income' : 'expenses'} transactions found
          </p>
        )}
      </div>
    </div>
  );
}