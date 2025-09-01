import React, { useState, useMemo } from 'react';
import { Trip, Member, Expense, ExpenseCategory, Category } from './types';
import TripSetup from './components/TripSetup';
import Header from './components/Header';
import BudgetSummary from './components/BudgetSummary';
import ExpenseFormModal from './components/ExpenseFormModal';
import MembersList from './components/MembersList';
import Expenses from './components/Expenses';
import ReportModal from './components/ReportModal';
import CategoryManagerModal from './components/CategoryManagerModal';
import { PlusIcon, DocumentReportIcon, CogIcon } from './components/Icons';

const INITIAL_CATEGORIES: Category[] = [
  { value: 'Travel', label: 'Travel', icon: 'PlaneIcon', color: '#3b82f6' },
  { value: 'Groceries', label: 'Groceries', icon: 'ShoppingCartIcon', color: '#10b981' },
  { value: 'Food & Beverage', label: 'Food & Beverage', icon: 'UtensilsIcon', color: '#f97316' },
  { value: 'Accommodation', label: 'Accommodation', icon: 'BedIcon', color: '#8b5cf6' },
  { value: 'Miscellaneous', label: 'Miscellaneous', icon: 'DotsHorizontalIcon', color: '#64748b' },
];


const App: React.FC = () => {
  const [trip, setTrip] = useState<Trip | null>(null);
  const [categories, setCategories] = useState<Category[]>(INITIAL_CATEGORIES);
  const [isExpenseModalOpen, setIsExpenseModalOpen] = useState(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);

  const handleTripSetup = (name: string, members: string[], contribution: number) => {
    setTrip({
      name,
      members: members.map((m) => ({ id: crypto.randomUUID(), name: m })),
      contributionPerMember: contribution,
      expenses: [],
    });
  };

  const handleAddExpense = (expenseData: Omit<Expense, 'id' | 'date'>) => {
    if (!trip) return;
    const newExpense: Expense = {
      ...expenseData,
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
    };
    setTrip({ ...trip, expenses: [...trip.expenses, newExpense] });
  };

  const handleUpdateExpense = (updatedExpense: Expense) => {
    if (!trip) return;
    setTrip({
      ...trip,
      expenses: trip.expenses.map(exp => exp.id === updatedExpense.id ? updatedExpense : exp)
    });
    setEditingExpense(null);
  }

  const handleDeleteExpense = (expenseId: string) => {
    if (!trip) return;
    setTrip({
      ...trip,
      expenses: trip.expenses.filter(exp => exp.id !== expenseId)
    });
  }

  const handleStartEditExpense = (expense: Expense) => {
    setEditingExpense(expense);
    setIsExpenseModalOpen(true);
  }

  const handleCloseExpenseModal = () => {
    setIsExpenseModalOpen(false);
    setEditingExpense(null);
  }
  
  const totals = useMemo(() => {
    if (!trip) return { budget: 0, spent: 0, remaining: 0 };
    const budget = trip.members.length * trip.contributionPerMember;
    const spent = trip.expenses.reduce((sum, expense) => sum + expense.amount, 0);
    const remaining = budget - spent;
    return { budget, spent, remaining };
  }, [trip]);

  if (!trip) {
    return <TripSetup onSetup={handleTripSetup} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header tripName={trip.name} />
      <main className="container mx-auto p-4 md:p-6 lg:p-8">
        <BudgetSummary {...totals} />

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <button
            onClick={() => setIsExpenseModalOpen(true)}
            className="flex items-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-lg shadow-md hover:bg-blue-600 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <PlusIcon className="w-5 h-5" />
            Add Expense
          </button>
          <button
            onClick={() => setIsCategoryModalOpen(true)}
            className="flex items-center gap-2 px-6 py-3 bg-gray-600 text-white font-semibold rounded-lg shadow-md hover:bg-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
          >
            <CogIcon className="w-5 h-5" />
            Manage Categories
          </button>
          <button
            onClick={() => setIsReportModalOpen(true)}
            className="flex items-center gap-2 px-6 py-3 bg-secondary text-white font-semibold rounded-lg shadow-md hover:bg-green-600 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
          >
            <DocumentReportIcon className="w-5 h-5" />
            Generate Report
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Expenses 
              expenses={trip.expenses} 
              categories={categories}
              onEdit={handleStartEditExpense}
              onDelete={handleDeleteExpense}
            />
          </div>
          <div>
            <MembersList members={trip.members} contribution={trip.contributionPerMember} />
          </div>
        </div>
      </main>

      <ExpenseFormModal
        isOpen={isExpenseModalOpen}
        onClose={handleCloseExpenseModal}
        onAddExpense={handleAddExpense}
        onUpdateExpense={handleUpdateExpense}
        expenseToEdit={editingExpense}
        categories={categories}
      />

      <ReportModal
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
        trip={trip}
        totals={totals}
        categories={categories}
      />
      
      <CategoryManagerModal
        isOpen={isCategoryModalOpen}
        onClose={() => setIsCategoryModalOpen(false)}
        categories={categories}
        expenses={trip.expenses}
        onAddCategory={(cat) => setCategories([...categories, cat])}
        onUpdateCategory={(updatedCat) => setCategories(categories.map(c => c.value === updatedCat.value ? updatedCat : c))}
        onDeleteCategory={(catValue) => setCategories(categories.filter(c => c.value !== catValue))}
      />
    </div>
  );
};

export default App;
