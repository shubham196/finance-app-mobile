import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import { typography } from '@/theme/typography';

interface AddExpenseModalProps {
  visible: boolean;
  onClose: () => void;
  onSave?: (data: { category: string; account: string; amount: string }) => void;
}

const categories = [
  { id: '1', name: 'Food & Groceries', icon: 'restaurant' },
  { id: '2', name: 'Travel', icon: 'car' },
  { id: '3', name: 'Shopping', icon: 'bag' },
  { id: '4', name: 'Bills', icon: 'receipt' },
  { id: '5', name: 'Entertainment', icon: 'film' },
];

const accounts = ['Cash Account', 'Credit Card', 'Debit Card', 'Savings Account'];

export const AddExpenseModal: React.FC<AddExpenseModalProps> = ({
  visible,
  onClose,
  onSave,
}) => {
  const [selectedCategory, setSelectedCategory] = useState(categories[0].name);
  const [selectedAccount, setSelectedAccount] = useState(accounts[0]);
  const [amount, setAmount] = useState('500');
  const [showCategoryPicker, setShowCategoryPicker] = useState(false);
  const [showAccountPicker, setShowAccountPicker] = useState(false);

  const handleSave = () => {
    if (onSave) {
      onSave({
        category: selectedCategory,
        account: selectedAccount,
        amount,
      });
    }
    onClose();
  };

  const selectedCategoryData = categories.find((c) => c.name === selectedCategory);

  return (
    <Modal visible={visible} onClose={onClose}>
      <View style={styles.modalContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Choose Category</Text>
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Ionicons name="close" size={24} color={colors.text} />
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Choose Category</Text>
          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => {
              setShowCategoryPicker(!showCategoryPicker);
              setShowAccountPicker(false);
            }}
          >
            {selectedCategoryData && (
              <Ionicons
                name={selectedCategoryData.icon as any}
                size={20}
                color={colors.text}
                style={styles.dropdownIcon}
              />
            )}
            <Text style={styles.dropdownText}>{selectedCategory}</Text>
            <Ionicons name="chevron-down" size={20} color={colors.textSecondary} />
          </TouchableOpacity>
          {showCategoryPicker && (
            <View style={styles.pickerContainer}>
              {categories.map((category) => (
                <TouchableOpacity
                  key={category.id}
                  style={styles.pickerItem}
                  onPress={() => {
                    setSelectedCategory(category.name);
                    setShowCategoryPicker(false);
                  }}
                >
                  <Ionicons
                    name={category.icon as any}
                    size={20}
                    color={colors.text}
                    style={styles.pickerIcon}
                  />
                  <Text style={styles.pickerText}>{category.name}</Text>
                  {selectedCategory === category.name && (
                    <Ionicons name="checkmark" size={20} color={colors.primary} />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Choose Account</Text>
          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => {
              setShowAccountPicker(!showAccountPicker);
              setShowCategoryPicker(false);
            }}
          >
            <Text style={styles.dropdownText}>{selectedAccount}</Text>
            <Ionicons name="chevron-down" size={20} color={colors.textSecondary} />
          </TouchableOpacity>
          {showAccountPicker && (
            <View style={styles.pickerContainer}>
              {accounts.map((account) => (
                <TouchableOpacity
                  key={account}
                  style={styles.pickerItem}
                  onPress={() => {
                    setSelectedAccount(account);
                    setShowAccountPicker(false);
                  }}
                >
                  <Text style={styles.pickerText}>{account}</Text>
                  {selectedAccount === account && (
                    <Ionicons name="checkmark" size={20} color={colors.primary} />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Add Amount</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              value={amount}
              onChangeText={setAmount}
              keyboardType="numeric"
              placeholder="0"
            />
          </View>
        </View>

        <Button title="Save" onPress={handleSave} style={styles.saveButton} />
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContent: {
    backgroundColor: colors.background,
    borderRadius: 16,
    padding: spacing.lg,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 5,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  title: {
    ...typography.h3,
    color: colors.text,
    fontWeight: '600',
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.backgroundSecondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  section: {
    marginBottom: spacing.lg,
  },
  label: {
    ...typography.captionBold,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.backgroundSecondary,
    borderRadius: 24,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  dropdownIcon: {
    marginRight: spacing.sm,
  },
  dropdownText: {
    ...typography.body,
    color: colors.text,
    flex: 1,
  },
  pickerContainer: {
    backgroundColor: colors.background,
    borderRadius: 12,
    marginTop: spacing.xs,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    maxHeight: 200,
  },
  pickerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  pickerIcon: {
    marginRight: spacing.sm,
  },
  pickerText: {
    ...typography.body,
    color: colors.text,
    flex: 1,
  },
  inputContainer: {
    backgroundColor: colors.backgroundSecondary,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: colors.border,
  },
  input: {
    ...typography.body,
    color: colors.text,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  saveButton: {
    marginTop: spacing.md,
  },
});

