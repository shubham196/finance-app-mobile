import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import { typography } from '@/theme/typography';

interface TransactionItemProps {
  id: string;
  title: string;
  amount: number;
  source: string;
  date: string;
  status: string;
  icon?: string;
}

export const TransactionItem: React.FC<TransactionItemProps> = ({
  title,
  amount,
  source,
  date,
  status,
  icon = 'receipt-outline',
}) => {
  const getIcon = () => {
    const iconMap: Record<string, string> = {
      Bus: 'bus-outline',
      Groceries: 'basket-outline',
      'Google Play': 'logo-google-playstore',
    };
    return iconMap[title] || icon;
  };

  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Ionicons name={getIcon() as any} size={24} color={colors.primary} />
      </View>
      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>From {source}</Text>
        <Text style={styles.date}>Payment : {date}</Text>
      </View>
      <View style={styles.right}>
        <Text style={styles.amount}>₹ {amount.toLocaleString('en-IN')}</Text>
        <Text style={styles.status}>{status}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.background,
    borderRadius: 12,
    padding: spacing.md,
    marginBottom: spacing.sm,
    marginHorizontal: spacing.md,
    alignItems: 'center',
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: `${colors.primary}15`,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  content: {
    flex: 1,
  },
  title: {
    ...typography.bodyBold,
    color: colors.text,
    marginBottom: spacing.xs / 2,
  },
  subtitle: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: spacing.xs / 2,
  },
  date: {
    ...typography.small,
    color: colors.textTertiary,
  },
  right: {
    alignItems: 'flex-end',
  },
  amount: {
    ...typography.bodyBold,
    color: colors.text,
    marginBottom: spacing.xs / 2,
  },
  status: {
    ...typography.caption,
    color: colors.success,
  },
});

