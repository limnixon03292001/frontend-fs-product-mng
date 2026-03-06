import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false, //our axios already handling retries, -> /api/axios.ts
    },
  },
});
