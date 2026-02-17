import { useQuery, useQueryClient } from "@tanstack/react-query";
import proxy from "@infrastructure/api";
import { useAuth } from "./useAuth";

export const usePopulateCSVData = () => {
  const auth = useAuth();
  const operator = auth.user?.groups?.[0]?.pk || undefined;
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ["populate", operator], // inclure operator pour que le cache soit unique
    queryFn: async () => {
      const response = await proxy.api.gsmDataList(
        operator ? { operator } : {},
      );
      return response.data;
    },
    enabled: false,
    staleTime: 1000 * 60 * 60, // 1h
  });

  // Fonction pour invalider et relancer
  const refresh = () => {
    queryClient.invalidateQueries({ queryKey: ["populate", operator] });
    query.refetch();
  };

  return { ...query, refresh };
};
