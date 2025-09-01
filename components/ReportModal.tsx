import React, { useMemo } from 'react';
import { Trip, Category } from '../types';
import { XIcon, WhatsAppIcon } from './Icons';

interface ReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  trip: Trip;
  totals: { budget: number; spent: number; remaining: number };
  categories: Category[];
}

const ReportModal: React.FC<ReportModalProps> = ({ isOpen, onClose, trip, totals, categories }) => {

  const reportText = useMemo(() => {
    const categoryTotals = categories.map(category => {
      const total = trip.expenses
        .filter(e => e.category === category.value)
        .reduce((sum, e) => sum + e.amount, 0);
      return { label: category.label, total };
    }).filter(ct => ct.total > 0);

    const settlement = totals.remaining / trip.members.length;

    let text = `*Kitty Expenses Report: ${trip.name}*\n\n`;
    text += `*Summary*\n`;
    text += `  - Total Budget: $${totals.budget.toFixed(2)}\n`;
    text += `  - Total Spent: $${totals.spent.toFixed(2)}\n`;
    text += `  - Remaining: $${totals.remaining.toFixed(2)}\n\n`;
    
    if (categoryTotals.length > 0) {
      text += `*Spending by Category*\n`;
      categoryTotals.forEach(ct => {
        text += `  - ${ct.label}: $${ct.total.toFixed(2)}\n`;
      });
      text += `\n`;
    }

    text += `*Settlement*\n`;
    if (settlement > 0) {
        text += `Each of the ${trip.members.length} members gets back *$${settlement.toFixed(2)}* from the remaining kitty.\n`;
    } else if (settlement < 0) {
        text += `The kitty is overspent. Each of the ${trip.members.length} members needs to contribute an additional *$${Math.abs(settlement).toFixed(2)}*.\n`;
    } else {
        text += `The kitty has been perfectly balanced! No settlement needed.\n`;
    }

    text += `\n_Report generated with Kitty Expenses._`;
    return text;
  }, [trip, totals, categories]);

  const handleShare = () => {
    const encodedText = encodeURIComponent(reportText);
    window.open(`httpshttps://api.whatsapp.com/send?text=${encodedText}`, '_blank');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-lg">
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-xl font-bold">Trip Report</h2>
          <button onClick={onClose} className="p-1 text-gray-400 hover:text-gray-600">
            <XIcon className="w-6 h-6" />
          </button>
        </div>
        <div className="p-6 max-h-[60vh] overflow-y-auto">
          <pre className="whitespace-pre-wrap font-sans text-sm bg-gray-50 p-4 rounded-md">
            {reportText}
          </pre>
        </div>
        <div className="p-4 border-t flex justify-end">
          <button
            onClick={handleShare}
            className="flex items-center gap-2 px-5 py-2 bg-[#25D366] text-white font-semibold rounded-lg shadow-md hover:bg-[#128C7E] transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#25D366]"
          >
            <WhatsAppIcon className="w-5 h-5" />
            Share on WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReportModal;
