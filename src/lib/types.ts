export type SplitType = "equal" | "percentage" | "exact";

export interface Member {
  id: string;
  name: string;
}

export interface Expense {
  id: string;
  title: string;
  amount: number;
  paidBy: string;
  involvedMembers: string[];
  splitType: SplitType;
  splitValues: Record<string, number>;
  date: string;
}

export interface Trip {
  id: string;
  name: string;
  currency: string;
  members: Member[];
  expenses: Expense[];
}

export interface Settlement {
  from: string;
  to: string;
  amount: number;
  paid: boolean;
}

export interface Balance {
  memberId: string;
  paid: number;
  owed: number;
  net: number;
}
