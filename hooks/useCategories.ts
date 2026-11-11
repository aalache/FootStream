"use client";

import { useQuery } from "@tanstack/react-query";

async function fetchCategories(signal: AbortSignal): Promise<Category[]> {
  const response = await fetch("/api/iptv?type=categories", { signal: signal });

  if (!response) {
    throw new Error("Failed to fetch categories !");
  }

  const categories = await response.json();

  if (!Array.isArray(categories)) {
    throw new Error("Invalid data response format");
  }

  return categories;
}

export function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: ({ signal }) => fetchCategories(signal),
    staleTime: Infinity,
    gcTime: Infinity,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    refetchOnReconnect: false,
  });
}
