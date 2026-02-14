import { Trip, Balance, Settlement } from "./types";
import { SPLIT_TYPES } from "./constants";

export function calculateBalances(trip: Trip): Balance[] {
  const balances: Record<string, { paid: number; owed: number }> = {};

  trip.members.forEach((m) => {
    balances[m.id] = { paid: 0, owed: 0 };
  });

  trip.expenses.forEach((expense) => {
    if (balances[expense.paidBy]) {
      balances[expense.paidBy].paid += expense.amount;
    }

    const involvedCount = expense.involvedMembers.length;
    if (involvedCount === 0) return;

    if (expense.splitType === SPLIT_TYPES.EQUAL) {
      const splitAmount = expense.amount / involvedCount;
      expense.involvedMembers.forEach((mId) => {
        if (balances[mId]) balances[mId].owed += splitAmount;
      });
    } else {
      expense.involvedMembers.forEach((mId) => {
        const val = expense.splitValues[mId] || 0;
        let share = 0;
        if (expense.splitType === SPLIT_TYPES.PERCENTAGE) {
          share = (val / 100) * expense.amount;
        } else {
          share = val;
        }
        if (balances[mId]) balances[mId].owed += share;
      });
    }
  });

  return Object.entries(balances).map(([memberId, data]) => ({
    memberId,
    paid: data.paid,
    owed: data.owed,
    net: data.paid - data.owed,
  }));
}

export function calculateSettlements(balances: Balance[]): Settlement[] {
  let debtors = balances
    .filter((b) => b.net < -0.01)
    .sort((a, b) => a.net - b.net)
    .map((b) => ({ ...b }));

  let creditors = balances
    .filter((b) => b.net > 0.01)
    .sort((a, b) => b.net - a.net)
    .map((b) => ({ ...b }));

  const settlements: Settlement[] = [];

  let i = 0;
  let j = 0;

  while (i < debtors.length && j < creditors.length) {
    const debtor = debtors[i];
    const creditor = creditors[j];

    const amount = Math.min(Math.abs(debtor.net), creditor.net);

    settlements.push({
      from: debtor.memberId,
      to: creditor.memberId,
      amount: Number(amount.toFixed(2)),
      paid: false,
    });

    debtor.net += amount;
    creditor.net -= amount;

    if (Math.abs(debtor.net) < 0.01) i++;
    if (creditor.net < 0.01) j++;
  }

  return settlements;
}
