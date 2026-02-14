import { createFileRoute, useParams } from "@tanstack/react-router";
import { useTripStore } from "../../../lib/store";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  addMemberSchema,
  type AddMemberFormValues,
} from "../../../lib/schemas";
import { Input } from "../../../components/ui/Input";
import { Button } from "../../../components/ui/Button";
import { UserPlus, User, AlertCircle, X } from "lucide-react";
import { useRef, useState } from "react";

export const Route = createFileRoute("/trip/$tripId/people")({
  component: People,
});

function People() {
  const { tripId } = useParams({ from: "/trip/$tripId/people" });
  const trip = useTripStore((state) =>
    state.trips.find((t) => t.id === tripId),
  )!;
  const addMember = useTripStore((state) => state.addMember);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isAdding, setIsAdding] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<AddMemberFormValues>({
    resolver: zodResolver(addMemberSchema),
    defaultValues: { name: "" },
  });

  const onSubmit = (data: AddMemberFormValues) => {
    const isDuplicate = trip.members.some(
      (m) => m.name.toLowerCase() === data.name.toLowerCase().trim(),
    );

    if (isDuplicate) {
      setError("name", { message: "Member name must be unique" });
      return;
    }

    addMember(tripId, data.name.trim());
    reset();
    setIsAdding(false);
  };

  return (
    <div ref={containerRef} className="space-y-4 md:space-y-6">
      <div className="bento-card bg-forest p-6 md:p-8 text-gray-800 flex justify-between items-end">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-70 mb-1">
            Total members
          </p>
          <h2 className="text-3xl md:text-5xl font-black mono tracking-tighter">
            {trip.members.length.toString().padStart(2, "0")}
          </h2>
        </div>
        {!isAdding && (
          <button
            onClick={() => setIsAdding(true)}
            className="w-12 h-12 md:w-14 md:h-14 bg-accent text-white rounded-xl md:rounded-2xl flex items-center justify-center shadow-xl btn-tactile"
          >
            <UserPlus size={24} className="md:w-7 md:h-7" strokeWidth={3} />
          </button>
        )}
      </div>

      {isAdding && (
        <div className="bento-card p-6 md:p-8 relative border-2 border-forest/20">
          <button
            onClick={() => setIsAdding(false)}
            className="absolute top-4 right-4 md:top-6 md:right-6 text-gray-400 hover:text-black"
          >
            <X size={20} />
          </button>
          <h3 className="text-xl md:text-2xl font-black tracking-tighter mb-4 md:mb-6">
            New Member
          </h3>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input {...register("name")} placeholder="Full Name" autoFocus />
            {errors.name && (
              <p className="text-[10px] md:text-xs text-red-600 flex items-center gap-1">
                <AlertCircle size={12} /> {errors.name.message}
              </p>
            )}
            <div className="flex gap-3">
              <Button type="submit" className="flex-1 bg-accent">
                Add to Trip
              </Button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
        {trip.members.map((member) => (
          <div
            key={member.id}
            className="member-card bento-card p-4 md:p-6 flex items-center gap-4"
          >
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-paper flex items-center justify-center text-forest">
              <User size={20} className="md:w-6 md:h-6" strokeWidth={2.5} />
            </div>
            <div>
              <span className="text-base md:text-lg font-black tracking-tight">
                {member.name}
              </span>
              <p className="text-[9px] md:text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                Member
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
