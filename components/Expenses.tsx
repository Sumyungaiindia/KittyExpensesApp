import React, { useState, useMemo } from 'react';
import { Expense, Category } from '../types';
import CategoryChart from './CategoryChart';
// FIX: Import DotsHorizontalIcon to use as a fallback.
import { TagIcon, CalendarIcon, PhotographIcon, TrashIcon, PencilIcon, ICON_MAP, DotsHorizontalIcon } from './Icons';

interface ExpenseItemProps {
    expense: Expense;
    category: Category | undefined;
    onEdit: (expense: Expense) => void;
    onDelete: (id: string) => void;
}

const ExpenseItem: React.FC<ExpenseItemProps> = ({ expense, category, onEdit, onDelete }) => {
  // FIX: Use DotsHorizontalIcon as a fallback to prevent error when category is undefined, as React.Fragment can't have a className prop.
  const Icon = category && ICON_MAP[category.icon] ? ICON_MAP[category.icon] : DotsHorizontalIcon;

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete "${expense.description}"?`)) {
      onDelete(expense.id);
    }
  };

  return (
    <li className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-gray-50 rounded-lg">
      <div className="flex items-center gap-4 mb-2 sm:mb-0">
        <div className="w-10 h-10 bg-primary/10 text-primary rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: category ? `${category.color}20` : '', color: category?.color }}>
          <Icon className="w-5 h-5" />
        </div>
        <div>
          <p className="font-semibold text-text-primary">{expense.description}</p>
          <div className="flex items-center flex-wrap gap-x-4 gap-y-1 text-xs text-text-secondary mt-1">
            <span className="flex items-center gap-1"><TagIcon className="w-3 h-3"/>{category?.label || expense.category}</span>
            <span className="flex items-center gap-1"><CalendarIcon className="w-3 h-3"/>{new Date(expense.date).toLocaleDateString()}</span>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-4 self-end sm:self-center">
        {expense.receipt && (
          <a href={expense.receipt} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
            <PhotographIcon className="w-5 h-5" />
          </a>
        )}
        <p className="text-lg font-bold text-red-500">
          -${expense.amount.toFixed(2)}
        </p>
        <button onClick={() => onEdit(expense)} className="p-1 text-gray-500 hover:text-blue-600"><PencilIcon className="w-5 h-5"/></button>
        <button onClick={handleDelete} className="p-1 text-gray-500 hover:text-red-600"><TrashIcon className="w-5 h-5"/></button>
      </div>
    </li>
  );
};


const Expenses: React.FC<{ expenses: Expense[], categories: Category[], onEdit: (expense: Expense) => void, onDelete: (id: string) => void }> = ({ expenses, categories, onEdit, onDelete }) => {
  const [sortOrder, setSortOrder] = useState('date-desc');

  const sortedExpenses = useMemo(() => {
    const sorted = [...expenses];
    switch (sortOrder) {
      case 'date-asc':
        return sorted.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
      case 'amount-desc':
        return sorted.sort((a, b) => b.amount - a.amount);
      case 'amount-asc':
        return sorted.sort((a, b) => a.amount - b.amount);
      case 'date-desc':
      default:
        return sorted.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    }
  }, [expenses, sortOrder]);
  
  const categoryMap = useMemo(() => new Map(categories.map(c => [c.value, c])), [categories]);

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h3 className="text-lg font-bold text-text-primary mb-4">Spending Breakdown</h3>
      <CategoryChart expenses={expenses} categories={categories} />
      
      <div className="flex justify-between items-center mt-8 mb-4">
        <h3 className="text-lg font-bold text-text-primary">Expense History</h3>
        <div>
          <label htmlFor="sort-expenses" className="sr-only">Sort Expenses</label>
          <select 
            id="sort-expenses"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm rounded-md"
          >
            <option value="date-desc">Date (Newest First)</option>
            <option value="date-asc">Date (Oldest First)</option>
            <option value="amount-desc">Amount (High to Low)</option>
            <option value="amount-asc">Amount (Low to High)</option>
          </select>
        </div>
      </div>
      {expenses.length > 0 ? (
        <ul className="space-y-3 max-h-96 overflow-y-auto pr-2">
          {sortedExpenses.map(expense => (
            <ExpenseItem 
                key={expense.id} 
                expense={expense}
                category={categoryMap.get(expense.category)}
                onEdit={onEdit}
                onDelete={onDelete}
            />
          ))}
        </ul>
      ) : (
        <p className="text-center text-text-secondary py-8">
          Your expenses will appear here once you add them.
        </p>
      )}
    </div>
  );
};

export default Expenses;