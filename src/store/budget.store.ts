import { create } from 'zustand';
import { Transaction } from '@/types/budget';
import { categories } from '@/data/categories';
import { initialTransactions } from '@/data/transactions';
import { BUDGET_CONSTANTS } from '@/utils/constants';

interface BudgetStore {
  transactions: Transaction[];
  categories: typeof categories;
  monthlyBudget: number;
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  removeTransaction: (id: string) => void;
  resetData: () => void;
  updateMonthlyBudget: (budget: number) => void;
}

export const useBudgetStore = create<BudgetStore>((set) => ({
  transactions: initialTransactions,
  categories: categories,
  monthlyBudget: BUDGET_CONSTANTS.DEFAULT_MONTHLY_BUDGET,

  addTransaction: (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now().toString(),
    };
    set((state) => ({
      transactions: [newTransaction, ...state.transactions],
    }));
  },

  removeTransaction: (id: string) => {
    set((state) => ({
      transactions: state.transactions.filter((t) => t.id !== id),
    }));
  },

  resetData: () => {
    set({
      transactions: initialTransactions,
      monthlyBudget: BUDGET_CONSTANTS.DEFAULT_MONTHLY_BUDGET,
    });
  },

  updateMonthlyBudget: (budget: number) => {
    set({ monthlyBudget: budget });
  },
}));

export const useTotalExpense = () => {
  return useBudgetStore((state) =>
    state.transactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0)
  );
};

export const useTotalIncome = () => {
  return useBudgetStore((state) =>
    state.transactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0)
  );
};

export const useCategoryTotals = () => {
  return useBudgetStore((state) => {
    const totals: Record<string, number> = {};
    state.transactions
      .filter((t) => t.type === 'expense')
      .forEach((transaction) => {
        if (!totals[transaction.category]) {
          totals[transaction.category] = 0;
        }
        totals[transaction.category] += transaction.amount;
      });
    return totals;
  });
};

