import { useState, useMemo } from 'react';
import { Plus, LogOut } from 'lucide-react';
import { Transaction, useStore } from '../lib/store';
import { TransactionList } from '../components/TransactionList';
import { TransactionForm } from '../components/TransactionForm';
import { TransactionFilters } from '../components/TransactionFilters';
import { ExpenseChart } from '../components/ExpenseChart';
import { useNavigate } from 'react-router-dom';
import {
  startOfMonth,
  endOfMonth,
  parseISO,
  isWithinInterval,
  compareDesc,
} from 'date-fns';

export function Dashboard() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | undefined>();
  const [filters, setFilters] = useState<{
    month?: Date;
    dateRange?: { start: Date; end: Date };
    sortBy?: 'amount' | 'date';
    sortOrder?: 'asc' | 'desc';
  }>({
    sortBy: 'date',
    sortOrder: 'desc',
  });

  const navigate = useNavigate();
  const user = useStore((state) => state.user);
  const setUser = useStore((state) => state.setUser);
  const allTransactions = useStore((state) => 
    state.getTransactionsByUser(user?.id || '')
  );

  const filteredTransactions = useMemo(() => {
    let filtered = [...allTransactions];

    // Apply date filters
    if (filters.month) {
      const start = startOfMonth(filters.month);
      const end = endOfMonth(filters.month);
      filtered = filtered.filter((t) =>
        isWithinInterval(parseISO(t.date), { start, end })
      );
    } else if (filters.dateRange) {
      filtered = filtered.filter((t) =>
        isWithinInterval(parseISO(t.date), filters.dateRange!)
      );
    }

    // Apply sorting
    filtered.sort((a, b) => {
      if (filters.sortBy === 'amount') {
        return filters.sortOrder === 'desc'
          ? b.amount - a.amount
          : a.amount - b.amount;
      }
      return filters.sortOrder === 'desc'
        ? compareDesc(parseISO(a.date), parseISO(b.date))
        : compareDesc(parseISO(b.date), parseISO(a.date));
    });

    return filtered;
  }, [allTransactions, filters]);

  const { totalIncome, totalExpenses } = useMemo(() => {
    return filteredTransactions.reduce(
      (acc, t) => {
        if (t.type === 'income') {
          acc.totalIncome += t.amount;
        } else {
          acc.totalExpenses += t.amount;
        }
        return acc;
      },
      { totalIncome: 0, totalExpenses: 0 }
    );
  }, [filteredTransactions]);

  const balance = totalIncome - totalExpenses;

  const handleLogout = () => {
    setUser(null);
    navigate('/login');
  };

  const handleEdit = (transaction: Transaction) => {
    setEditingTransaction(transaction);
    setIsFormOpen(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <nav className="glass-morphism sticky top-0 border-b border-gray-200 px-4 py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <h1 className="text-xl font-bold text-gray-900">Financial Dashboard</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">Welcome, {user?.name}</span>
            <button onClick={handleLogout} className="btn-secondary">
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </button>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-8 grid gap-6 sm:grid-cols-3">
          <div className="card p-6">
            <p className="text-sm font-medium text-gray-600">Total Income</p>
            <p className="mt-2 text-2xl font-bold text-green-600">
              ${totalIncome.toFixed(2)}
            </p>
          </div>
          <div className="card p-6">
            <p className="text-sm font-medium text-gray-600">Total Expenses</p>
            <p className="mt-2 text-2xl font-bold text-red-600">
              ${totalExpenses.toFixed(2)}
            </p>
          </div>
          <div className="card p-6">
            <p className="text-sm font-medium text-gray-600">Balance</p>
            <p className={`mt-2 text-2xl font-bold ${
              balance >= 0 ? 'text-blue-600' : 'text-red-600'
            }`}>
              ${balance.toFixed(2)}
            </p>
          </div>
        </div>

        <div className="mb-8">
          <ExpenseChart transactions={filteredTransactions} />
        </div>

        <div className="mb-8 flex items-center justify-between">
          <TransactionFilters onFilterChange={setFilters} />
          <button
            onClick={() => {
              setEditingTransaction(undefined);
              setIsFormOpen(true);
            }}
            className="btn-primary"
          >
            <Plus className="mr-2 h-5 w-5" />
            Add Transaction
          </button>
        </div>

        {isFormOpen && (
          <div className="card mb-8 p-6">
            <h2 className="mb-4 text-xl font-semibold">
              {editingTransaction ? 'Edit' : 'Add'} Transaction
            </h2>
            <TransactionForm
              transaction={editingTransaction}
              onSubmit={() => {
                setIsFormOpen(false);
                setEditingTransaction(undefined);
              }}
            />
          </div>
        )}

        <div className="grid gap-8 lg:grid-cols-2">
          <TransactionList
            type="income"
            onEdit={handleEdit}
            transactions={filteredTransactions.filter((t) => t.type === 'income')}
          />
          <TransactionList
            type="expense"
            onEdit={handleEdit}
            transactions={filteredTransactions.filter((t) => t.type === 'expense')}
          />
        </div>
      </main>
    </div>
  );
}