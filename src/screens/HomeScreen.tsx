import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { HomeHeader } from '@/components/home/HomeHeader';
import { AccountSelector } from '@/components/home/AccountSelector';
import { HomeBalanceCard } from '@/components/home/HomeBalanceCard';
import { QuickActions } from '@/components/home/QuickActions';
import { TransactionItem } from '@/components/home/TransactionItem';
import { AddExpenseModal } from '@/components/home/AddExpenseModal';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import { typography } from '@/theme/typography';

const mockTransactions = [
  {
    id: '1',
    title: 'Bus',
    amount: 500,
    source: 'Cash Acc',
    date: 'Sep 2025',
    status: 'Success',
  },
  {
    id: '2',
    title: 'Groceries',
    amount: 700,
    source: 'Cash Acc',
    date: 'Sep 2025',
    status: 'Success',
  },
  {
    id: '3',
    title: 'Google Play',
    amount: 700,
    source: 'Credit Card',
    date: 'Sep 2025',
    status: 'Success',
  },
];

export const HomeScreen: React.FC = () => {
  const balance = 60000;
  const [isAddExpenseModalVisible, setIsAddExpenseModalVisible] = useState(false);

  const quickActions = [
    { id: '1', label: 'Add Income', icon: 'arrow-down-circle-outline', onPress: () => {} },
    {
      id: '2',
      label: 'Add Expense',
      icon: 'arrow-up-circle-outline',
      onPress: () => setIsAddExpenseModalVisible(true),
    },
    { id: '3', label: 'Set Alerts', icon: 'notifications-outline', onPress: () => {} },
    { id: '4', label: 'Set Goals', icon: 'flag-outline', onPress: () => {} },
  ];

  const handleSaveExpense = (data: { category: string; account: string; amount: string }) => {
    console.log('Expense saved:', data);
  };

  return (
    <View style={styles.container}>
      <HomeHeader />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <AccountSelector />
        <HomeBalanceCard balance={balance} />
        <QuickActions actions={quickActions} />

        <View style={styles.transactionsSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Transactions</Text>
            <TouchableOpacity>
              <Text style={styles.viewAll}>View All</Text>
            </TouchableOpacity>
          </View>
          {mockTransactions.map((transaction) => (
            <TransactionItem key={transaction.id} {...transaction} />
          ))}
        </View>
      </ScrollView>

      <AddExpenseModal
        visible={isAddExpenseModalVisible}
        onClose={() => setIsAddExpenseModalVisible(false)}
        onSave={handleSaveExpense}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.screenBackground,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: spacing.xl,
  },
  transactionsSection: {
    marginTop: spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    marginBottom: spacing.md,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.text,
    fontWeight: '600',
  },
  viewAll: {
    ...typography.body,
    color: colors.primary,
    fontWeight: '500',
  },
});

