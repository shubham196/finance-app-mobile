export type TransactionType = 'income' | 'expense';

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface Transaction {
  id: string;
  amount: number;
  category: string;
  note: string;
  date: Date;
  type: TransactionType;
}

export interface BudgetState {
  transactions: Transaction[];
  categories: Category[];
  monthlyBudget: number;
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  removeTransaction: (id: string) => void;
  resetData: () => void;
  updateMonthlyBudget: (budget: number) => void;
  totalExpense: number;
  totalIncome: number;
  categoryTotals: Record<string, number>;
}

