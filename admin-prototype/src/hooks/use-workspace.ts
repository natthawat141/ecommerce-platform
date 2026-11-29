import { useQuery } from "@tanstack/react-query";
import { adapter } from "@/mock-adapter";

export function useWorkspace() {
  const { data, isError, refetch } = useQuery({
    queryKey: ["demo-workspace"],
    queryFn: () => adapter.loadWorkspace(),
    staleTime: Infinity,
    retry: false,
  });
  const refresh = async () => {
    await refetch({ throwOnError: true });
  };
  return { data, error: isError, refresh };
}
