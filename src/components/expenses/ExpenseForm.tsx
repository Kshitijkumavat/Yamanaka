import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Member, SplitType, Expense } from "../../lib/types";
import { SPLIT_TYPES } from "../../lib/constants";
import { expenseSchema, type ExpenseFormValues } from "../../lib/schemas";
import { Input } from "../ui/Input";
import { Button } from "../ui/Button";
import { Checkbox } from "../ui/Checkbox";
import { cn } from "../../lib/utils";
import { AlertCircle } from "lucide-react";
import { useEffect, useRef } from "react";

interface ExpenseFormProps {
  members: Member[];
  currency: string;
  onSubmit: (expense: Omit<Expense, "id" | "date">) => void;
  onCancel: () => void;
}

export function ExpenseForm({
  members,
  currency,
  onSubmit,
  onCancel,
}: ExpenseFormProps) {
  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    trigger,
    formState: { errors },
  } = useForm<ExpenseFormValues>({
    resolver: zodResolver(expenseSchema) as any,
    defaultValues: {
      title: "",
      amount: undefined,
      paidBy: members[0]?.id || "",
      involvedMembers: members.map((m) => m.id),
      splitType: SPLIT_TYPES.EQUAL,
      splitValues: {},
    },
  });

  const splitType = watch("splitType");
  const involvedMembers = watch("involvedMembers");
  const amount = watch("amount");
  const prevSplitType = useRef(splitType);

  useEffect(() => {
    if (prevSplitType.current !== splitType) {
      const count = involvedMembers.length;
      if (count > 0) {
        const newValues: Record<string, number> = {};

        if (splitType === SPLIT_TYPES.PERCENTAGE) {
          const base = Math.floor(100 / count);
          const remainder = 100 % count;
          involvedMembers.forEach((id, idx) => {
            newValues[id] = base + (idx < remainder ? 1 : 0);
          });
        } else if (splitType === SPLIT_TYPES.EXACT && amount) {
          const base = Math.floor((amount * 100) / count) / 100;
          let totalDistributed = 0;
          involvedMembers.forEach((id, idx) => {
            if (idx === count - 1) {
              newValues[id] = Number((amount - totalDistributed).toFixed(2));
            } else {
              newValues[id] = base;
              totalDistributed += base;
            }
          });
        }

        setValue("splitValues", newValues, { shouldValidate: true });
      }
      prevSplitType.current = splitType;
    }
  }, [splitType, involvedMembers, amount, setValue]);

  useEffect(() => {
    if (splitType !== SPLIT_TYPES.EQUAL) {
      trigger("splitValues");
    }
  }, [amount, splitType, involvedMembers, trigger]);

  const onFormSubmit = (data: ExpenseFormValues) => {
    onSubmit({
      ...data,
      splitValues: data.splitValues || {},
    });
  };

  const handleToggleMember = (memberId: string) => {
    const current = involvedMembers;
    const next = current.includes(memberId)
      ? current.filter((id) => id !== memberId)
      : [...current, memberId];

    setValue("involvedMembers", next, { shouldValidate: true });
  };

  const splitValuesError = (errors.splitValues as any)?.message as
    | string
    | undefined;

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6">
      <div className="space-y-4">
        <div>
          <Input
            {...register("title")}
            placeholder="Description"
            className={cn(
              errors.title && "border-red-500 focus:border-red-500",
            )}
          />
          {errors.title && (
            <p className="mt-1 text-xs text-red-600">{errors.title.message}</p>
          )}
        </div>

        <div className="relative">
          <span className="absolute left-0 top-2.5 text-gray-500 mono text-lg">
            {currency}
          </span>
          <Input
            type="number"
            step="0.01"
            min="0"
            placeholder="0.00"
            {...register("amount")}
            className={cn(
              "pl-6",
              errors.amount && "border-red-500 focus:border-red-500",
            )}
          />
          {errors.amount && (
            <p className="mt-1 text-xs text-red-600">{errors.amount.message}</p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-bold text-gray-700 mb-2">
          Paid By
        </label>
        <select
          {...register("paidBy")}
          className="w-full px-4 py-3 border rounded-xl outline-none focus:ring-2 focus:ring-brand-500 bg-white text-base appearance-none border-gray-200"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='currentColor'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "right 1rem center",
            backgroundSize: "1.25rem",
          }}
        >
          {members.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-bold text-gray-700 mb-3">
          Split Type
        </label>

        <Controller
          control={control}
          name="splitType"
          render={({ field }) => (
            <div className="flex gap-2 mb-6">
              {(Object.values(SPLIT_TYPES) as SplitType[]).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => field.onChange(type)}
                  className={cn(
                    "py-2 px-3 text-sm rounded-xl capitalize border transition-all font-bold",
                    field.value === type
                      ? "bg-accent text-white border-accent shadow-md shadow-accent/20"
                      : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50",
                  )}
                >
                  {type}
                </button>
              ))}
            </div>
          )}
        />

        <div className="space-y-4 px-1">
          {members.map((m) => (
            <div key={m.id} className="flex flex-col gap-1">
              <div className="flex items-center gap-4">
                <Checkbox
                  checked={involvedMembers.includes(m.id)}
                  onChange={() => handleToggleMember(m.id)}
                />
                <span className="flex-1 text-base font-medium text-gray-700">
                  {m.name}
                </span>

                {involvedMembers.includes(m.id) &&
                  splitType !== SPLIT_TYPES.EQUAL && (
                    <div className="flex items-center gap-2">
                      <div className="relative">
                        <input
                          type="number"
                          step="0.01"
                          {...register(`splitValues.${m.id}`)}
                          className={cn(
                            "w-24 text-right py-1 border-b-2 bg-transparent outline-none transition-all mono text-base",
                            (errors.splitValues as any)?.[m.id]
                              ? "border-red-500"
                              : "border-gray-200 focus:border-accent",
                          )}
                        />
                      </div>
                      <span className="text-sm font-bold text-gray-400 w-4">
                        {splitType === SPLIT_TYPES.PERCENTAGE ? "%" : currency}
                      </span>
                    </div>
                  )}
              </div>
              {(errors.splitValues as any)?.[m.id] && (
                <p className="text-[10px] text-red-600 text-right font-bold uppercase">
                  {(errors.splitValues as any)[m.id].message}
                </p>
              )}
            </div>
          ))}

          {errors.involvedMembers && (
            <p className="text-xs text-red-600 mt-2 flex items-center gap-1 font-bold">
              <AlertCircle size={12} /> {errors.involvedMembers.message}
            </p>
          )}

          {splitValuesError && splitType !== SPLIT_TYPES.EQUAL && (
            <div className="mt-4 p-4 bg-red-50 border border-red-100 rounded-2xl text-xs text-red-600 flex items-center gap-3">
              <AlertCircle size={16} className="shrink-0" />
              <span className="font-bold">{splitValuesError}</span>
            </div>
          )}
        </div>
      </div>

      <div className="flex gap-4 pt-4">
        <Button
          variant="outline"
          type="button"
          onClick={onCancel}
          className="flex-1 rounded-2xl border-gray-200 text-gray-700"
        >
          Cancel
        </Button>
        <Button type="submit" className="flex-1 rounded-2xl bg-accent">
          Save Expense
        </Button>
      </div>
    </form>
  );
}
