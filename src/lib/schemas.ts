import { z } from "zod";
import { SPLIT_TYPES } from "./constants";

const nameSchema = z
  .string()
  .trim()
  .min(3, "Must be at least 3 characters")
  .max(50, "Must be less than 50 characters")
  .regex(/^(?!\d+$).+$/, "Cannot consist of only numbers");

export const createTripSchema = z.object({
  name: nameSchema,
  members: z
    .array(
      z.object({
        name: nameSchema,
      }),
    )
    .min(2, "At least 2 members are required")
    .max(20, "Maximum 20 members allowed")
    .refine(
      (members) => {
        const names = members.map((m) => m.name.toLowerCase().trim());
        return new Set(names).size === names.length;
      },
      {
        message: "Member names must be unique",
      },
    ),
});

export const addMemberSchema = z.object({
  name: nameSchema,
});

export type CreateTripFormValues = z.infer<typeof createTripSchema>;
export type AddMemberFormValues = z.infer<typeof addMemberSchema>;

const expenseBaseSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Description must be at least 3 characters")
    .max(100, "Description is too long"),
  amount: z.coerce
    .number()
    .min(0.01, "Amount must be at least 0.01")
    .max(10000000, "Amount exceeds limit"),
  paidBy: z.string().min(1, "Payer is required"),
  involvedMembers: z
    .array(z.string())
    .min(1, "At least one member must be involved"),
  splitType: z.enum([
    SPLIT_TYPES.EQUAL,
    SPLIT_TYPES.PERCENTAGE,
    SPLIT_TYPES.EXACT,
  ]),
  splitValues: z.record(
    z.string(),
    z.coerce
      .number()
      .min(0, "Value cannot be negative")
      .max(10000000, "Value too large"),
  ),
});

export type ExpenseFormValues = z.infer<typeof expenseBaseSchema>;

export const expenseSchema = expenseBaseSchema.superRefine((data, ctx) => {
  if (data.splitType === SPLIT_TYPES.PERCENTAGE) {
    const totalPercentage = data.involvedMembers.reduce(
      (sum, memberId) => sum + (data.splitValues[memberId] || 0),
      0,
    );

    data.involvedMembers.forEach((memberId) => {
      const val = data.splitValues[memberId] || 0;
      if (val > 100) {
        ctx.addIssue({
          code: "custom",
          message: "Percentage cannot exceed 100",
          path: ["splitValues", memberId],
        });
      }
    });

    if (Math.abs(totalPercentage - 100) > 0.1) {
      ctx.addIssue({
        code: "custom",
        message: `Percentages must sum to 100% (Current: ${totalPercentage.toFixed(2)}%)`,
        path: ["splitValues"],
      });
    }
  }

  if (data.splitType === SPLIT_TYPES.EXACT) {
    const totalAmount = data.involvedMembers.reduce(
      (sum, memberId) => sum + (data.splitValues[memberId] || 0),
      0,
    );

    if (Math.abs(totalAmount - data.amount) > 0.01) {
      ctx.addIssue({
        code: "custom",
        message: `Split amounts must equal total amount ${data.amount} (Current: ${totalAmount.toFixed(2)})`,
        path: ["splitValues"],
      });
    }
  }
});
