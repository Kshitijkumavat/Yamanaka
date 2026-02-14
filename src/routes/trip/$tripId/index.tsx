import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/trip/$tripId/")({
  beforeLoad: ({ params }) => {
    throw redirect({
      to: "/trip/$tripId/expenses",
      params: { tripId: params.tripId },
    });
  },
});
