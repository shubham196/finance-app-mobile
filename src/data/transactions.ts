import { Transaction } from '@/types/budget';

const getDate = (daysAgo: number): Date => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date;
};

export const initialTransactions: Transaction[] = [
  {
    id: '1',
    amount: 500,
    category: 'Food',
    note: 'Lunch at restaurant',
    date: getDate(0),
    type: 'expense',
  },
  {
    id: '2',
    amount: 2000,
    category: 'Rent',
    note: 'Monthly rent payment',
    date: getDate(1),
    type: 'expense',
  },
  {
    id: '3',
    amount: 300,
    category: 'Travel',
    note: 'Uber ride',
    date: getDate(2),
    type: 'expense',
  },
  {
    id: '4',
    amount: 50000,
    category: 'Others',
    note: 'Salary',
    date: getDate(3),
    type: 'income',
  },
  {
    id: '5',
    amount: 1500,
    category: 'Shopping',
    note: 'Clothes shopping',
    date: getDate(4),
    type: 'expense',
  },
  {
    id: '6',
    amount: 800,
    category: 'Food',
    note: 'Groceries',
    date: getDate(5),
    type: 'expense',
  },
  {
    id: '7',
    amount: 1200,
    category: 'Bills',
    note: 'Electricity bill',
    date: getDate(6),
    type: 'expense',
  },
  {
    id: '8',
    amount: 450,
    category: 'Travel',
    note: 'Train ticket',
    date: getDate(7),
    type: 'expense',
  },
  {
    id: '9',
    amount: 600,
    category: 'Food',
    note: 'Dinner with friends',
    date: getDate(8),
    type: 'expense',
  },
  {
    id: '10',
    amount: 2500,
    category: 'Shopping',
    note: 'Electronics',
    date: getDate(9),
    type: 'expense',
  },
  {
    id: '11',
    amount: 900,
    category: 'Bills',
    note: 'Internet bill',
    date: getDate(10),
    type: 'expense',
  },
  {
    id: '12',
    amount: 350,
    category: 'Food',
    note: 'Breakfast',
    date: getDate(11),
    type: 'expense',
  },
  {
    id: '13',
    amount: 700,
    category: 'Travel',
    note: 'Cab fare',
    date: getDate(12),
    type: 'expense',
  },
  {
    id: '14',
    amount: 1800,
    category: 'Shopping',
    note: 'Furniture',
    date: getDate(13),
    type: 'expense',
  },
  {
    id: '15',
    amount: 550,
    category: 'Bills',
    note: 'Water bill',
    date: getDate(14),
    type: 'expense',
  },
];

