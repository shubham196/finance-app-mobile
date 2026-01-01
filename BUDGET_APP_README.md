# Budget Tracker App

A fully functional Budget Tracker mobile app built with React Native, Expo, and TypeScript.

## Features

- ✅ **Dashboard Screen**
  - Total Balance display
  - Monthly Income & Expenses
  - Category-wise expense breakdown
  - Monthly expense chart
  - Recent transactions (last 5)

- ✅ **Add Expense Screen**
  - Amount input
  - Category selection (Food, Travel, Rent, Shopping, Bills, Others)
  - Note input
  - Date picker
  - Income/Expense toggle

- ✅ **Transactions Screen**
  - List of all transactions
  - Grouped by date
  - Category icons with colors
  - Delete transaction functionality

- ✅ **Profile Screen**
  - Monthly budget limit (editable)
  - Reset mock data
  - App settings preview

## Installation

1. Install dependencies:
```bash
npm install --legacy-peer-deps
```

2. Start the development server:
```bash
npm start
```

3. Run on your platform:
```bash
# iOS
npm run ios

# Android
npm run android
```

## Project Structure

```
src/
 ├── app/
 │    ├── navigation/
 │    │    ├── RootNavigator.tsx
 │    │    └── BottomTabs.tsx
 │    └── index.tsx
 │
 ├── screens/
 │    ├── DashboardScreen.tsx
 │    ├── AddExpenseScreen.tsx
 │    ├── TransactionsScreen.tsx
 │    └── ProfileScreen.tsx
 │
 ├── components/
 │    ├── cards/
 │    │    ├── BalanceCard.tsx
 │    │    ├── ExpenseCard.tsx
 │    │    └── CategoryCard.tsx
 │    ├── charts/
 │    │    └── MonthlyChart.tsx
 │    └── ui/
 │         ├── Button.tsx
 │         ├── Input.tsx
 │         └── Modal.tsx
 │
 ├── store/
 │    └── budget.store.ts
 │
 ├── data/
 │    ├── categories.ts
 │    └── transactions.ts
 │
 ├── utils/
 │    ├── format.ts
 │    └── constants.ts
 │
 ├── theme/
 │    ├── colors.ts
 │    ├── spacing.ts
 │    └── typography.ts
 │
 └── types/
      └── budget.ts
```

## State Management

The app uses Zustand for state management. The budget store includes:
- `transactions[]` - Array of all transactions
- `categories[]` - Available categories
- `monthlyBudget` - Monthly budget limit
- `addTransaction()` - Add new transaction
- `removeTransaction()` - Delete transaction
- `resetData()` - Reset all data
- `updateMonthlyBudget()` - Update budget limit

## Mock Data

The app comes preloaded with:
- 15 sample transactions
- 6 categories (Food, Travel, Rent, Shopping, Bills, Others)
- Default monthly budget: ₹25,000

## Tech Stack

- React Native 0.81.5
- Expo SDK 54
- TypeScript
- React Navigation (Bottom Tabs)
- Zustand (State Management)
- Expo Vector Icons
- React Native Gesture Handler
- React Native Reanimated

## Notes

- All data is stored locally (no backend)
- Transactions persist in memory (resets on app restart)
- Use the Profile screen to reset data
- Currency is set to Indian Rupees (₹)

