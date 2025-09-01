
import React from 'react';

interface BudgetSummaryProps {
  budget: number;
  spent: number;
  remaining: number;
}

const StatCard: React.FC<{ title: string; amount: number; colorClass: string }> = ({ title, amount, colorClass }) => (
  <div className="bg-white p-4 rounded-lg shadow-sm text-center">
    <p className="text-sm font-medium text-text-secondary">{title}</p>
    <p className={`text-2xl font-bold ${colorClass}`}>${amount.toFixed(2)}</p>
  </div>
);

const BudgetSummary: React.FC<BudgetSummaryProps> = ({ budget, spent, remaining }) => {
  const spentPercentage = budget > 0 ? (spent / budget) * 100 : 0;
  
  const getProgressBarColor = () => {
    if (spentPercentage > 90) return 'bg-red-500';
    if (spentPercentage > 70) return 'bg-yellow-500';
    return 'bg-secondary';
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h2 className="text-xl font-bold text-center mb-4 text-text-primary">Budget Overview</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard title="Total Budget" amount={budget} colorClass="text-primary" />
        <StatCard title="Total Spent" amount={spent} colorClass="text-red-500" />
        <StatCard title="Remaining" amount={remaining} colorClass="text-green-500" />
      </div>
      <div className="mt-6">
        <div className="flex justify-between items-center mb-1">
            <span className="text-sm font-medium text-text-secondary">Spent</span>
            <span className="text-sm font-medium text-text-primary">{spentPercentage.toFixed(0)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
          <div
            className={`h-4 rounded-full transition-all duration-500 ${getProgressBarColor()}`}
            style={{ width: `${spentPercentage}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default BudgetSummary;
