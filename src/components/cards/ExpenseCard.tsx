import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import { typography } from '@/theme/typography';
import { formatCurrency } from '@/utils/format';

interface ExpenseCardProps {
  title: string;
  amount: number;
  subtitle?: string;
  color?: string;
}

export const ExpenseCard: React.FC<ExpenseCardProps> = ({
  title,
  amount,
  subtitle,
  color = colors.primary,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={[styles.amount, { color }]}>{formatCurrency(amount)}</Text>
      {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background,
    borderRadius: 16,
    padding: spacing.md,
    marginRight: spacing.md,
    minWidth: 140,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  title: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  amount: {
    ...typography.h3,
    marginBottom: spacing.xs / 2,
  },
  subtitle: {
    ...typography.small,
    color: colors.textTertiary,
  },
});

