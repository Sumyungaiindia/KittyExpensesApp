import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Expense, Category } from '../types';

interface CategoryChartProps {
  expenses: Expense[];
  categories: Category[];
}

const CategoryChart: React.FC<CategoryChartProps> = ({ expenses, categories }) => {
  const data = categories.map(category => {
    const total = expenses
      .filter(e => e.category === category.value)
      .reduce((sum, e) => sum + e.amount, 0);
    return { name: category.label, value: total, color: category.color };
  }).filter(d => d.value > 0);

  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-text-secondary">
        <p>No spending data to display yet.</p>
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          outerRadius={80}
          fill="#8884d8"
          dataKey="value"
          nameKey="name"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip formatter={(value: number) => `$${value.toFixed(2)}`} />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
};

export default CategoryChart;
