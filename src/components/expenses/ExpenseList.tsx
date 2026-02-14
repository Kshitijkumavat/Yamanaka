import { useState, useRef, useMemo } from "react";
import { Trip, Expense } from "../../lib/types";
import { formatCurrency } from "../../lib/utils";
import { Trash2, ChevronDown, ChevronUp } from "lucide-react";
import { SPLIT_TYPES } from "../../lib/constants";
import { Button } from "../ui/Button";

export function ExpenseList({
  trip,
  onDelete,
}: {
  trip: Trip;
  onDelete: (id: string) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sortedExpenses = useMemo(
    () => [...trip.expenses].reverse(),
    [trip.expenses],
  );

  return (
    <div ref={containerRef} className="space-y-3">
      {sortedExpenses.length === 0 ? (
        <div className="p-12 text-center text-gray-400 font-bold uppercase tracking-widest text-[10px] opacity-50">
          No records found
        </div>
      ) : (
        sortedExpenses.map((expense) => (
          <ExpenseRow
            key={expense.id}
            expense={expense}
            trip={trip}
            onDelete={() => onDelete(expense.id)}
          />
        ))
      )}
    </div>
  );
}

function ExpenseRow({
  expense,
  trip,
  onDelete,
}: {
  expense: Expense;
  trip: Trip;
  onDelete: () => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const paidBy =
    trip.members.find((m) => m.id === expense.paidBy)?.name || "??";

  return (
    <div className="expense-row bento-card overflow-hidden">
      <div
        className="p-4 md:p-6 flex items-center justify-between cursor-pointer"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-center gap-4 md:gap-6">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-paper flex flex-col items-center justify-center leading-none">
            <span className="text-[8px] md:text-[10px] font-black uppercase opacity-40">
              {new Date(expense.date).toLocaleString("default", {
                month: "short",
              })}
            </span>
            <span className="text-base md:text-lg font-black mono">
              {new Date(expense.date).getDate()}
            </span>
          </div>
          <div>
            <h4 className="font-bold text-base md:text-lg tracking-tight">
              {expense.title}
            </h4>
            <p className="text-[9px] md:text-xs font-bold text-gray-400 uppercase tracking-widest">
              Paid by {paidBy}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 md:gap-4">
          <div className="text-right">
            <div className="text-lg md:text-xl font-black mono">
              {formatCurrency(expense.amount, trip.currency)}
            </div>
          </div>
          {expanded ? (
            <ChevronUp size={18} className="md:w-5 md:h-5" />
          ) : (
            <ChevronDown size={18} className="md:w-5 md:h-5" />
          )}
        </div>
      </div>

      {expanded && (
        <div className="px-4 pb-4 md:px-6 md:pb-6 pt-2 border-t border-black/5 bg-paper/30">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
            {expense.involvedMembers.map((mId) => {
              const memberName =
                trip.members.find((m) => m.id === mId)?.name || "Unknown";
              let share = 0;
              if (expense.splitType === SPLIT_TYPES.EQUAL)
                share = expense.amount / expense.involvedMembers.length;
              else if (expense.splitType === SPLIT_TYPES.PERCENTAGE)
                share =
                  ((expense.splitValues[mId] || 0) / 100) * expense.amount;
              else share = expense.splitValues[mId] || 0;

              return (
                <div
                  key={mId}
                  className="flex justify-between items-center p-2.5 md:p-3 bg-white rounded-xl border border-black/5"
                >
                  <span className="text-xs md:text-sm font-bold text-gray-500">
                    {memberName}
                  </span>
                  <span className="font-black mono text-xs md:text-sm">
                    {formatCurrency(share, trip.currency)}
                  </span>
                </div>
              );
            })}
          </div>
          <Button
            variant="ghost"
            onClick={onDelete}
            className="w-full text-[10px] font-black uppercase tracking-widest py-2"
          >
            <Trash2 size={12} className="md:w-[14px] md:h-[14px]" /> Delete
            Expense
          </Button>
        </div>
      )}
    </div>
  );
}
