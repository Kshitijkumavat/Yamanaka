import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTripStore } from "../lib/store";
import {
  X,
  Plus,
  AlertCircle,
  Compass,
  Users as UsersIcon,
} from "lucide-react";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";
import { createTripSchema, type CreateTripFormValues } from "../lib/schemas";
import { cn } from "../lib/utils";
import { useRef } from "react";

export const Route = createFileRoute("/create")({
  component: CreateTrip,
});

function CreateTrip() {
  const navigate = useNavigate();
  const addTrip = useTripStore((state) => state.addTrip);
  const containerRef = useRef<HTMLDivElement>(null);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateTripFormValues>({
    resolver: zodResolver(createTripSchema),
    defaultValues: {
      name: "",
      members: [{ name: "" }, { name: "" }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "members",
  });

  const onSubmit = (data: CreateTripFormValues) => {
    addTrip(
      data.name.trim(),
      data.members.map((m) => m.name.trim()),
    );
    navigate({ to: "/" });
  };

  return (
    <div ref={containerRef} className="space-y-6 md:space-y-8">
      <header className="create-anim space-y-2">
        <h1 className="text-3xl md:text-6xl font-black tracking-tighter leading-none">
          New Trip
        </h1>
      </header>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4 md:space-y-6"
      >
        <div className="create-anim bento-card p-5 md:p-8">
          <div className="flex items-center gap-3 mb-4 md:mb-6 text-accent">
            <Compass size={20} className="md:w-6 md:h-6" strokeWidth={3} />
            <h3 className="text-lg md:text-xl font-black tracking-tight">
              Trip Name
            </h3>
          </div>

          <div className="space-y-4">
            <div>
              <Input
                {...register("name")}
                placeholder="e.g. Euro Summer 2024"
                className={cn(errors.name && "border-red-500")}
              />
              {errors.name && (
                <p className="mt-2 text-[10px] md:text-xs text-red-600 font-bold flex items-center gap-1">
                  <AlertCircle size={12} /> {errors.name.message}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="create-anim bento-card p-5 md:p-8">
          <div className="flex items-center justify-between mb-6 md:mb-8">
            <div className="flex items-center gap-3 text-forest">
              <UsersIcon size={20} className="md:w-6 md:h-6" strokeWidth={3} />
              <h3 className="text-lg md:text-xl font-black tracking-tight">
                The Squad
              </h3>
            </div>
            <div className="px-2 py-0.5 md:px-3 md:py-1 bg-forest/10 text-forest rounded-full text-[8px] md:text-[10px] font-black uppercase tracking-widest">
              {fields.length} Members
            </div>
          </div>

          <div className="space-y-4">
            {fields.map((field, index) => (
              <div key={field.id} className="group relative">
                <div className="flex gap-3 md:gap-4 items-end">
                  <div className="flex-1">
                    <label className="block text-[8px] md:text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">
                      Member #{index + 1}
                    </label>
                    <Input
                      {...register(`members.${index}.name`)}
                      placeholder="Enter name"
                      className={cn(
                        errors.members?.[index]?.name && "border-red-500",
                      )}
                    />
                  </div>
                  {fields.length > 2 && (
                    <button
                      type="button"
                      onClick={() => remove(index)}
                      className="mb-2 md:mb-3 p-2 text-gray-300 hover:text-red-500 transition-colors"
                    >
                      <X size={18} />
                    </button>
                  )}
                </div>
                {errors.members?.[index]?.name && (
                  <p className="mt-1 text-[9px] md:text-[10px] text-red-600 font-bold uppercase tracking-tight flex items-center gap-1">
                    <AlertCircle size={10} />{" "}
                    {errors.members[index]?.name?.message}
                  </p>
                )}
              </div>
            ))}
          </div>

          {errors.members?.root && (
            <p className="mt-4 p-3 bg-red-50 rounded-xl text-[10px] md:text-xs text-red-600 font-bold flex items-center gap-2">
              <AlertCircle size={14} /> {errors.members.root.message}
            </p>
          )}

          <button
            type="button"
            disabled={fields.length >= 20}
            onClick={() => append({ name: "" })}
            className="mt-6 md:mt-8 w-full py-3 md:py-4 border-2 border-dashed border-gray-200 rounded-xl md:rounded-2xl text-gray-400 font-bold text-xs md:text-sm flex items-center justify-center gap-2 hover:border-accent hover:text-accent hover:bg-accent/5 transition-all group disabled:opacity-50"
          >
            <Plus
              size={16}
              className="group-hover:rotate-90 transition-transform md:w-[18px] md:h-[18px]"
              strokeWidth={3}
            />
            Add Member
          </button>
        </div>

        <div className="create-anim flex gap-3 md:gap-4 pt-4">
          <Button
            variant="outline"
            type="button"
            onClick={() => navigate({ to: "/" })}
            className="flex-1 py-3 md:py-4 rounded-2xl md:rounded-3xl"
          >
            Go Back
          </Button>
          <Button
            type="submit"
            className="flex-[2] py-3 md:py-4 rounded-2xl md:rounded-3xl"
          >
            Start Splitting
          </Button>
        </div>
      </form>
    </div>
  );
}
