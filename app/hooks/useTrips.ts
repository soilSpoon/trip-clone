import { useQuery } from "@tanstack/react-query";
import { fetchTrips } from "../api/trips";

interface UseTripsOptions {
  userId: number | null;
  enabled?: boolean;
}

export function useTrips({ userId, enabled = true }: UseTripsOptions) {
  const {
    data: trips,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["trips", userId],
    queryFn: () => fetchTrips(userId || undefined),
    enabled: enabled && userId !== null,
  });

  return {
    trips,
    isLoading,
    isError,
    error,
  };
}

