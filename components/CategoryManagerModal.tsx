import React, { useState, useEffect } from 'react';
import { Category, Expense } from '../types';
import { XIcon, TrashIcon, PencilIcon, PlusIcon, ICON_MAP } from './Icons';

interface CategoryManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  categories: Category[];
  expenses: Expense[];
  onAddCategory: (category: Category) => void;
  onUpdateCategory: (category: Category) => void;
  onDeleteCategory: (value: string) => void;
}

const CategoryManagerModal: React.FC<CategoryManagerModalProps> = ({
  isOpen,
  onClose,
  categories,
  expenses,
  onAddCategory,
  onUpdateCategory,
  onDeleteCategory
}) => {
  const [isEditing, setIsEditing] = useState<string | null>(null); // Store value of category being edited
  const [label, setLabel] = useState('');
  const [color, setColor] = useState('#3b82f6');
  const [icon, setIcon] = useState(Object.keys(ICON_MAP)[0]);

  useEffect(() => {
    if (!isOpen) {
      resetForm();
    }
  }, [isOpen]);

  const resetForm = () => {
    setIsEditing(null);
    setLabel('');
    setColor('#3b82f6');
    setIcon(Object.keys(ICON_MAP)[0]);
  };

  const handleEditClick = (category: Category) => {
    setIsEditing(category.value);
    setLabel(category.label);
    setColor(category.color);
    setIcon(category.icon);
  };

  const isCategoryInUse = (value: string) => {
    return expenses.some(expense => expense.category === value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!label) {
      alert("Category name cannot be empty.");
      return;
    }

    if (isEditing) {
      onUpdateCategory({ value: isEditing, label, color, icon });
    } else {
      const newCategory: Category = {
        value: label, // For simplicity, value is the same as the label for new categories
        label,
        color,
        icon,
      };
      if (categories.some(c => c.value === newCategory.value)) {
        alert("A category with this name already exists.");
        return;
      }
      onAddCategory(newCategory);
    }
    resetForm();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-lg">
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-xl font-bold">Manage Categories</h2>
          <button onClick={onClose} className="p-1 text-gray-400 hover:text-gray-600">
            <XIcon className="w-6 h-6" />
          </button>
        </div>
        <div className="p-6">
            <form onSubmit={handleSubmit} className="p-4 bg-gray-50 rounded-lg space-y-4 mb-6">
                <h3 className="font-bold text-lg">{isEditing ? 'Edit Category' : 'Add New Category'}</h3>
                <div>
                    <label htmlFor="cat-label" className="block text-sm font-medium text-gray-700">Category Name</label>
                    <input id="cat-label" type="text" value={label} onChange={e => setLabel(e.target.value)}
                     className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                     placeholder="e.g., Entertainment" required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="cat-icon" className="block text-sm font-medium text-gray-700">Icon</label>
                        <select id="cat-icon" value={icon} onChange={e => setIcon(e.target.value)}
                         className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary">
                            {Object.keys(ICON_MAP).map(iconName => <option key={iconName} value={iconName}>{iconName.replace('Icon', '')}</option>)}
                        </select>
                    </div>
                     <div>
                        <label htmlFor="cat-color" className="block text-sm font-medium text-gray-700">Color</label>
                        <input id="cat-color" type="color" value={color} onChange={e => setColor(e.target.value)} className="mt-1 block w-full h-10 px-1 py-1 bg-white border border-gray-300 rounded-md shadow-sm"/>
                    </div>
                </div>
                <div className="flex justify-end gap-2">
                    {isEditing && <button type="button" onClick={resetForm} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300">Cancel Edit</button>}
                    <button type="submit" className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-md hover:bg-blue-600">
                        <PlusIcon className="w-4 h-4"/>{isEditing ? 'Save Changes' : 'Add Category'}
                    </button>
                </div>
            </form>

            <h3 className="font-bold text-lg mb-2">Existing Categories</h3>
            <ul className="space-y-2 max-h-60 overflow-y-auto">
                {categories.map(cat => {
                    const inUse = isCategoryInUse(cat.value);
                    const Icon = ICON_MAP[cat.icon];
                    return (
                        <li key={cat.value} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: `${cat.color}20`, color: cat.color }}>
                                    {Icon && <Icon className="w-5 h-5"/>}
                                </div>
                                <span className="font-medium">{cat.label}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <button onClick={() => handleEditClick(cat)} className="p-1 text-gray-500 hover:text-blue-600"><PencilIcon className="w-5 h-5"/></button>
                                <button onClick={() => onDeleteCategory(cat.value)} disabled={inUse}
                                    className="p-1 text-gray-500 hover:text-red-600 disabled:text-gray-300 disabled:cursor-not-allowed"
                                    title={inUse ? "Cannot delete category while in use" : "Delete category"}>
                                    <TrashIcon className="w-5 h-5"/>
                                </button>
                            </div>
                        </li>
                    );
                })}
            </ul>
        </div>
      </div>
    </div>
  );
};

export default CategoryManagerModal;
