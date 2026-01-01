export const STORAGE_KEYS = {
  AUTH_TOKEN: '@auth_token',
  USER_DATA: '@user_data',
  BUDGET_DATA: '@budget_data',
} as const;

export const API_CONFIG = {
  TIMEOUT: 30000,
  RETRY_ATTEMPTS: 3,
} as const;

export const BUDGET_CONSTANTS = {
  DEFAULT_MONTHLY_BUDGET: 25000,
  CURRENCY_SYMBOL: '₹',
} as const;

