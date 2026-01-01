import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import { typography } from '@/theme/typography';
import { formatCurrency } from '@/utils/format';

interface BalanceCardProps {
  balance: number;
  income: number;
  expense: number;
}

export const BalanceCard: React.FC<BalanceCardProps> = ({
  balance,
  income,
  expense,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Total Balance</Text>
      <Text style={styles.balance}>{formatCurrency(balance)}</Text>
      <View style={styles.row}>
        <View style={styles.item}>
          <View style={[styles.iconContainer, styles.incomeIcon]}>
            <Text style={styles.iconText}>↓</Text>
          </View>
          <View style={styles.itemContent}>
            <Text style={styles.itemLabel}>Income</Text>
            <Text style={[styles.itemValue, styles.incomeValue]}>
              {formatCurrency(income)}
            </Text>
          </View>
        </View>
        <View style={styles.item}>
          <View style={[styles.iconContainer, styles.expenseIcon]}>
            <Text style={styles.iconText}>↑</Text>
          </View>
          <View style={styles.itemContent}>
            <Text style={styles.itemLabel}>Expense</Text>
            <Text style={[styles.itemValue, styles.expenseValue]}>
              {formatCurrency(expense)}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.primary,
    borderRadius: 20,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  label: {
    ...typography.caption,
    color: colors.white,
    opacity: 0.8,
    marginBottom: spacing.xs,
  },
  balance: {
    ...typography.h1,
    color: colors.white,
    marginBottom: spacing.lg,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  incomeIcon: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  expenseIcon: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  iconText: {
    color: colors.white,
    fontSize: 20,
  },
  itemContent: {
    flex: 1,
  },
  itemLabel: {
    ...typography.caption,
    color: colors.white,
    opacity: 0.8,
    marginBottom: spacing.xs / 2,
  },
  itemValue: {
    ...typography.bodyBold,
    color: colors.white,
  },
  incomeValue: {
    color: colors.white,
  },
  expenseValue: {
    color: colors.white,
  },
});

