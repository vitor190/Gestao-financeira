import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { format, parseISO } from 'date-fns';
import { Transaction } from '../lib/store';

interface ExpenseChartProps {
  transactions: Transaction[];
}

export function ExpenseChart({ transactions }: ExpenseChartProps) {
  // Group transactions by month and calculate totals
  const monthlyData = transactions.reduce((acc, transaction) => {
    const month = format(parseISO(transaction.date), 'MMM yyyy');
    if (!acc[month]) {
      acc[month] = {
        month,
        income: 0,
        expenses: 0,
      };
    }
    
    if (transaction.type === 'income') {
      acc[month].income += transaction.amount;
    } else {
      acc[month].expenses += transaction.amount;
    }
    
    return acc;
  }, {} as Record<string, { month: string; income: number; expenses: number }>);

  const data = Object.values(monthlyData).sort((a, b) => 
    parseISO(format(parseISO(a.month), 'yyyy-MM')).getTime() -
    parseISO(format(parseISO(b.month), 'yyyy-MM')).getTime()
  );

  return (
    <div className="card h-[400px] p-4">
      <h2 className="mb-4 text-lg font-semibold text-gray-900">Monthly Overview</h2>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip
            formatter={(value: number) => [`$${value.toFixed(2)}`, '']}
            contentStyle={{ backgroundColor: 'white', border: '1px solid #e5e7eb' }}
          />
          <Bar dataKey="income" fill="#22c55e" name="Income" />
          <Bar dataKey="expenses" fill="#ef4444" name="Expenses" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}