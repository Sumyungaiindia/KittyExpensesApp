export type ExpenseCategory = string;

export interface Category {
  value: string;
  label: string;
  icon: string; // Corresponds to a key in ICON_MAP
  color: string;
}

export interface Member {
  id: string;
  name: string;
}

export interface Expense {
  id: string;
  description: string;
  amount: number;
  category: ExpenseCategory;
  date: string;
  receipt?: string; // Base64 encoded image
}

export interface Trip {
  name: string;
  members: Member[];
  contributionPerMember: number;
  expenses: Expense[];
}
