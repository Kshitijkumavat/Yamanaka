import { createFileRoute, useParams } from "@tanstack/react-router";
import { useTripStore } from "../../../lib/store";
import { useState, useRef } from "react";
import { Plus, X } from "lucide-react";
import { ExpenseForm } from "../../../components/expenses/ExpenseForm";
import { ExpenseList } from "../../../components/expenses/ExpenseList";
import { formatCurrency } from "../../../lib/utils";

export const Route = createFileRoute("/trip/$tripId/expenses")({
  component: Expenses,
});

function Expenses() {
  const { tripId } = useParams({ from: "/trip/$tripId/expenses" });
  const trip = useTripStore((state) =>
    state.trips.find((t) => t.id === tripId),
  )!;
  const addExpense = useTripStore((state) => state.addExpense);
  const deleteExpense = useTripStore((state) => state.deleteExpense);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);

  const totalSpend = trip.expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="bento-card bg-accent p-6 md:p-8 text-gray-800 flex justify-between items-end">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-70 mb-1">
            Total Spend
          </p>
          <h2 className="text-3xl md:text-5xl font-black mono tracking-tighter">
            {formatCurrency(totalSpend, trip.currency)}
          </h2>
        </div>
        {!isFormOpen && (
          <button
            onClick={() => setIsFormOpen(true)}
            className="w-12 h-12 md:w-14 md:h-14 bg-accent text-white rounded-xl md:rounded-2xl flex items-center justify-center shadow-xl btn-tactile"
          >
            <Plus size={24} className="md:w-7 md:h-7" strokeWidth={3} />
          </button>
        )}
      </div>

      {isFormOpen && (
        <div ref={formRef} className="bento-card p-6 md:p-8 relative">
          <button
            onClick={() => setIsFormOpen(false)}
            className="absolute top-4 right-4 md:top-6 md:right-6 text-gray-400 hover:text-black"
          >
            <X size={20} />
          </button>
          <h3 className="text-xl md:text-2xl font-black tracking-tighter mb-6 md:mb-8">
            New Expense
          </h3>
          <ExpenseForm
            members={trip.members}
            currency={trip.currency}
            onCancel={() => setIsFormOpen(false)}
            onSubmit={(data) => {
              addExpense(tripId, data);
              setIsFormOpen(false);
            }}
          />
        </div>
      )}

      <ExpenseList trip={trip} onDelete={(id) => deleteExpense(tripId, id)} />
    </div>
  );
}
