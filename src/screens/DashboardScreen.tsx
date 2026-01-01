import React, { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ScreenWrapper } from '@/components/layout/ScreenWrapper';
import { BalanceCard } from '@/components/cards/BalanceCard';
import { ExpenseCard } from '@/components/cards/ExpenseCard';
import { CategoryCard } from '@/components/cards/CategoryCard';
import { MonthlyChart } from '@/components/charts/MonthlyChart';
import { useBudgetStore, useTotalExpense, useTotalIncome, useCategoryTotals } from '@/store/budget.store';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import { typography } from '@/theme/typography';
import { formatDate } from '@/utils/format';
import { Ionicons } from '@expo/vector-icons';

export const DashboardScreen: React.FC = () => {
  const navigation = useNavigation();
  const { transactions, monthlyBudget, categories } = useBudgetStore();
  const totalExpense = useTotalExpense();
  const totalIncome = useTotalIncome();
  const categoryTotals = useCategoryTotals();

  const balance = totalIncome - totalExpense;
  const recentTransactions = transactions.slice(0, 5);

  const chartData = useMemo(() => {
    const expenses = transactions.filter((t) => t.type === 'expense');
    const grouped: Record<string, number> = {};
    
    expenses.forEach((transaction) => {
      const date = new Date(transaction.date);
      const weekStart = new Date(date);
      weekStart.setDate(date.getDate() - date.getDay());
      const weekKey = weekStart.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
      
      if (!grouped[weekKey]) {
        grouped[weekKey] = 0;
      }
      grouped[weekKey] += transaction.amount;
    });

    return Object.entries(grouped)
      .slice(-7)
      .map(([x, y]) => ({ x, y }));
  }, [transactions]);

  const getCategoryIcon = (category: string) => {
    const categoryData = categories.find((c) => c.name === category);
    return categoryData?.icon || 'ellipse';
  };

  const getCategoryColor = (category: string) => {
    const categoryData = categories.find((c) => c.name === category);
    return categoryData?.color || colors.textTertiary;
  };

  const maxCategoryAmount = Math.max(...Object.values(categoryTotals), 1);

  return (
    <ScreenWrapper>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Welcome back!</Text>
            <Text style={styles.subtitle}>Track your expenses</Text>
          </View>
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => navigation.navigate('AddExpense' as never)}
          >
            <Ionicons name="add" size={24} color={colors.white} />
          </TouchableOpacity>
        </View>

        <BalanceCard balance={balance} income={totalIncome} expense={totalExpense} />

        <View style={styles.row}>
          <ExpenseCard
            title="Monthly Budget"
            amount={monthlyBudget}
            subtitle={`Spent: ${Math.round((totalExpense / monthlyBudget) * 100)}%`}
            color={colors.primary}
          />
          <ExpenseCard
            title="Remaining"
            amount={Math.max(0, monthlyBudget - totalExpense)}
            color={colors.success}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Expenses by Category</Text>
          {categories.map((category) => {
            const amount = categoryTotals[category.name] || 0;
            const percentage = maxCategoryAmount > 0 ? (amount / maxCategoryAmount) * 100 : 0;
            return (
              <CategoryCard
                key={category.id}
                category={category.name}
                amount={amount}
                icon={category.icon}
                color={category.color}
                percentage={percentage}
              />
            );
          })}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Monthly Overview</Text>
          <MonthlyChart data={chartData} />
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Transactions</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Transactions' as never)}>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>
          {recentTransactions.map((transaction) => (
            <View key={transaction.id} style={styles.transactionItem}>
              <View
                style={[
                  styles.transactionIcon,
                  { backgroundColor: `${getCategoryColor(transaction.category)}20` },
                ]}
              >
                <Ionicons
                  name={getCategoryIcon(transaction.category) as any}
                  size={20}
                  color={getCategoryColor(transaction.category)}
                />
              </View>
              <View style={styles.transactionContent}>
                <Text style={styles.transactionCategory}>{transaction.category}</Text>
                <Text style={styles.transactionNote}>{transaction.note}</Text>
                <Text style={styles.transactionDate}>{formatDate(transaction.date)}</Text>
              </View>
              <Text
                style={[
                  styles.transactionAmount,
                  transaction.type === 'income' ? styles.incomeAmount : styles.expenseAmount,
                ]}
              >
                {transaction.type === 'income' ? '+' : '-'}₹{transaction.amount.toLocaleString('en-IN')}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  greeting: {
    ...typography.h2,
    color: colors.text,
    marginBottom: spacing.xs / 2,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
  },
  addButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  row: {
    flexDirection: 'row',
    marginBottom: spacing.lg,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.md,
  },
  seeAll: {
    ...typography.body,
    color: colors.primary,
  },
  transactionItem: {
    flexDirection: 'row',
    backgroundColor: colors.background,
    borderRadius: 12,
    padding: spacing.md,
    marginBottom: spacing.sm,
    alignItems: 'center',
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  transactionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  transactionContent: {
    flex: 1,
  },
  transactionCategory: {
    ...typography.bodyBold,
    color: colors.text,
    marginBottom: spacing.xs / 2,
  },
  transactionNote: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: spacing.xs / 2,
  },
  transactionDate: {
    ...typography.small,
    color: colors.textTertiary,
  },
  transactionAmount: {
    ...typography.bodyBold,
  },
  incomeAmount: {
    color: colors.income,
  },
  expenseAmount: {
    color: colors.expense,
  },
});

