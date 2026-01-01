import React, { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { ScreenWrapper } from '@/components/layout/ScreenWrapper';
import { useBudgetStore } from '@/store/budget.store';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import { typography } from '@/theme/typography';
import { formatDate, formatDateGroup, getDateKey } from '@/utils/format';
import { Ionicons } from '@expo/vector-icons';
import { Transaction } from '@/types/budget';

export const TransactionsScreen: React.FC = () => {
  const { transactions, removeTransaction, categories } = useBudgetStore();

  const groupedTransactions = useMemo(() => {
    const grouped: Record<string, Transaction[]> = {};
    
    transactions
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .forEach((transaction) => {
        const key = getDateKey(transaction.date);
        if (!grouped[key]) {
          grouped[key] = [];
        }
        grouped[key].push(transaction);
      });

    return grouped;
  }, [transactions]);

  const getCategoryIcon = (category: string) => {
    const categoryData = categories.find((c) => c.name === category);
    return categoryData?.icon || 'ellipse';
  };

  const getCategoryColor = (category: string) => {
    const categoryData = categories.find((c) => c.name === category);
    return categoryData?.color || colors.textTertiary;
  };

  return (
    <ScreenWrapper>
      <ScrollView showsVerticalScrollIndicator={false}>
        {Object.entries(groupedTransactions).map(([dateKey, dayTransactions]) => {
          const firstTransaction = dayTransactions[0];
          const displayDate = formatDateGroup(new Date(firstTransaction.date));

          return (
            <View key={dateKey} style={styles.group}>
              <Text style={styles.groupHeader}>{displayDate}</Text>
              {dayTransactions.map((transaction) => (
                <View key={transaction.id} style={styles.transactionItem}>
                  <View
                    style={[
                      styles.transactionIcon,
                      { backgroundColor: `${getCategoryColor(transaction.category)}20` },
                    ]}
                  >
                    <Ionicons
                      name={getCategoryIcon(transaction.category) as any}
                      size={24}
                      color={getCategoryColor(transaction.category)}
                    />
                  </View>
                  <View style={styles.transactionContent}>
                    <Text style={styles.transactionCategory}>{transaction.category}</Text>
                    <Text style={styles.transactionNote}>{transaction.note}</Text>
                    <Text style={styles.transactionDate}>{formatDate(transaction.date)}</Text>
                  </View>
                  <View style={styles.transactionRight}>
                    <Text
                      style={[
                        styles.transactionAmount,
                        transaction.type === 'income'
                          ? styles.incomeAmount
                          : styles.expenseAmount,
                      ]}
                    >
                      {transaction.type === 'income' ? '+' : '-'}₹
                      {transaction.amount.toLocaleString('en-IN')}
                    </Text>
                    <TouchableOpacity
                      style={styles.deleteButton}
                      onPress={() => removeTransaction(transaction.id)}
                    >
                      <Ionicons name="trash-outline" size={18} color={colors.error} />
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
            </View>
          );
        })}
        {transactions.length === 0 && (
          <View style={styles.emptyContainer}>
            <Ionicons name="receipt-outline" size={64} color={colors.textTertiary} />
            <Text style={styles.emptyText}>No transactions yet</Text>
            <Text style={styles.emptySubtext}>Start by adding your first expense</Text>
          </View>
        )}
      </ScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  group: {
    marginBottom: spacing.xl,
  },
  groupHeader: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.md,
    paddingHorizontal: spacing.sm,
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
    width: 48,
    height: 48,
    borderRadius: 24,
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
  transactionRight: {
    alignItems: 'flex-end',
  },
  transactionAmount: {
    ...typography.bodyBold,
    marginBottom: spacing.xs,
  },
  incomeAmount: {
    color: colors.income,
  },
  expenseAmount: {
    color: colors.expense,
  },
  deleteButton: {
    padding: spacing.xs,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xxl * 2,
  },
  emptyText: {
    ...typography.h3,
    color: colors.text,
    marginTop: spacing.lg,
    marginBottom: spacing.xs,
  },
  emptySubtext: {
    ...typography.body,
    color: colors.textSecondary,
  },
});

