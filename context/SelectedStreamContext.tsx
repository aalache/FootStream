"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

interface SelectedStreamContextType {
  selectedStream: Channel | null;
  setSelectedStream: (channel: Channel | null) => void;
}

export const selectedStreamContext =
  createContext<SelectedStreamContextType | null>(null);

export function StreamProvider({ children }: { children: React.ReactNode }) {
  const [selectedStream, setSelectedStream] = useState<Channel | null>(null);
  const [hydrate, setHydrate] = useState<boolean | null>(null);
  // Restore Selected stream
  useEffect(() => {
    try {
      const savedStream = sessionStorage.getItem("selectedStream");
      if (savedStream) {
        setSelectedStream(JSON.parse(savedStream));
        setHydrate(true);
      } else {
        setHydrate(false);
      }
      console.log("get:", selectedStream);
    } catch (error) {
      sessionStorage.removeItem("selectedStream");
    }
  }, []);

  // Save Selected stream
  useEffect(() => {
    if (selectedStream) {
      sessionStorage.setItem("selectedStream", JSON.stringify(selectedStream));
      console.log("save:", selectedStream);
    } else {
      sessionStorage.removeItem("selectedStream");
    }
  }, [selectedStream]);

  const contextValue = useMemo(
    () => ({
      selectedStream,
      setSelectedStream,
    }),
    [selectedStream],
  );

  return (
    <selectedStreamContext.Provider value={contextValue}>
      {children}
    </selectedStreamContext.Provider>
  );
}

export function useSelectedStream() {
  const context = useContext(selectedStreamContext);
  if (!context) {
    throw new Error(
      "useSelectedStream() hook must be used inside StreamProvider",
    );
  }

  return context;
}
