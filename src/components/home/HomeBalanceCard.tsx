import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import { typography } from '@/theme/typography';

interface HomeBalanceCardProps {
  balance: number;
  savingsMessage?: string;
}

export const HomeBalanceCard: React.FC<HomeBalanceCardProps> = ({
  balance,
  savingsMessage = 'You saved ₹5000 in last Month 🎉',
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Your Balance</Text>
      <Text style={styles.balance}>₹ {balance.toLocaleString('en-IN')}</Text>
      <View style={styles.infoPill}>
        <Ionicons name="information-circle-outline" size={16} color={colors.success} />
        <Text style={styles.infoText}>{savingsMessage}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background,
    borderRadius: 16,
    padding: spacing.lg,
    marginHorizontal: spacing.md,
    marginBottom: spacing.lg,
    alignItems: 'center',
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  label: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  balance: {
    ...typography.h1,
    color: colors.text,
    marginBottom: spacing.md,
    fontWeight: '700',
  },
  infoPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: `${colors.success}15`,
    borderRadius: 20,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  infoText: {
    ...typography.caption,
    color: colors.success,
    marginLeft: spacing.xs,
    fontWeight: '500',
  },
});

