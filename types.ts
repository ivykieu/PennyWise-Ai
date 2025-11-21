export type TransactionType = 'INCOME' | 'EXPENSE';

export interface Transaction {
  id: string;
  amount: number;
  description: string;
  category: string;
  date: string;
  type: TransactionType;
}

export interface TransactionWithBalance extends Transaction {
  runningBalance: number;
}

export interface ExpenseSummary {
  category: string;
  amount: number;
  color: string;
}

export interface ParsedTransaction {
  amount: number;
  description: string;
  category: string;
  date: string;
  type: TransactionType;
}