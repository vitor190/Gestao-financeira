import { useState } from 'react';
import { format, startOfMonth, endOfMonth, subMonths } from 'date-fns';
import { Filter, SortDesc, SortAsc } from 'lucide-react';

interface TransactionFiltersProps {
  onFilterChange: (filters: {
    month?: Date;
    dateRange?: { start: Date; end: Date };
    sortBy?: 'amount' | 'date';
    sortOrder?: 'asc' | 'desc';
  }) => void;
}

export function TransactionFilters({ onFilterChange }: TransactionFiltersProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState<Date | undefined>();
  const [dateRange, setDateRange] = useState<{ start: string; end: string }>({
    start: '',
    end: '',
  });
  const [sortBy, setSortBy] = useState<'amount' | 'date'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  const handleMonthSelect = (monthsAgo: number) => {
    const date = subMonths(new Date(), monthsAgo);
    setSelectedMonth(date);
    setDateRange({ start: '', end: '' });
    onFilterChange({
      month: date,
      sortBy,
      sortOrder,
    });
  };

  const handleDateRangeChange = (
    field: 'start' | 'end',
    value: string
  ) => {
    const newRange = { ...dateRange, [field]: value };
    setDateRange(newRange);
    setSelectedMonth(undefined);

    if (newRange.start && newRange.end) {
      onFilterChange({
        dateRange: {
          start: new Date(newRange.start),
          end: new Date(newRange.end),
        },
        sortBy,
        sortOrder,
      });
    }
  };

  const handleSortChange = (newSortBy: 'amount' | 'date') => {
    const newSortOrder = sortBy === newSortBy && sortOrder === 'desc' ? 'asc' : 'desc';
    setSortBy(newSortBy);
    setSortOrder(newSortOrder);
    onFilterChange({
      month: selectedMonth,
      dateRange: dateRange.start && dateRange.end
        ? {
            start: new Date(dateRange.start),
            end: new Date(dateRange.end),
          }
        : undefined,
      sortBy: newSortBy,
      sortOrder: newSortOrder,
    });
  };

  return (
    <div className="mb-6">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="btn-secondary"
      >
        <Filter className="mr-2 h-4 w-4" />
        Filters
      </button>

      {isOpen && (
        <div className="mt-4 space-y-4 rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
          <div className="space-y-2">
            <h3 className="font-medium text-gray-900">Time Period</h3>
            <div className="flex flex-wrap gap-2">
              {[0, 1, 2, 3].map((monthsAgo) => (
                <button
                  key={monthsAgo}
                  onClick={() => handleMonthSelect(monthsAgo)}
                  className={`rounded-full px-3 py-1 text-sm ${
                    selectedMonth &&
                    format(selectedMonth, 'M/yyyy') ===
                      format(subMonths(new Date(), monthsAgo), 'M/yyyy')
                      ? 'bg-blue-100 text-blue-700'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {format(subMonths(new Date(), monthsAgo), 'MMMM yyyy')}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="font-medium text-gray-900">Custom Range</h3>
            <div className="flex flex-wrap gap-4">
              <div>
                <label className="block text-sm text-gray-600">Start Date</label>
                <input
                  type="date"
                  value={dateRange.start}
                  onChange={(e) => handleDateRangeChange('start', e.target.value)}
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600">End Date</label>
                <input
                  type="date"
                  value={dateRange.end}
                  onChange={(e) => handleDateRangeChange('end', e.target.value)}
                  className="input-field"
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="font-medium text-gray-900">Sort By</h3>
            <div className="flex gap-2">
              <button
                onClick={() => handleSortChange('amount')}
                className={`flex items-center rounded-lg px-3 py-1 text-sm ${
                  sortBy === 'amount'
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Amount
                {sortBy === 'amount' && (
                  sortOrder === 'desc' ? (
                    <SortDesc className="ml-1 h-4 w-4" />
                  ) : (
                    <SortAsc className="ml-1 h-4 w-4" />
                  )
                )}
              </button>
              <button
                onClick={() => handleSortChange('date')}
                className={`flex items-center rounded-lg px-3 py-1 text-sm ${
                  sortBy === 'date'
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Date
                {sortBy === 'date' && (
                  sortOrder === 'desc' ? (
                    <SortDesc className="ml-1 h-4 w-4" />
                  ) : (
                    <SortAsc className="ml-1 h-4 w-4" />
                  )
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}