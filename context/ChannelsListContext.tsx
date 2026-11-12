"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

interface ChannelsListContextType {
  channelsList: Channel[] | null;
  setChannelsList: (channels: Channel[]) => void;
}

export const ChannelsContext = createContext<ChannelsListContextType | null>(
  null,
);

export function ChannelsProvider({ children }: { children: React.ReactNode }) {
  const [channelsList, setChannelsList] = useState<Channel[] | null>(null);

  // Restore Selected channels
  useEffect(() => {
    const savedChannels = sessionStorage.getItem("channelsList");

    if (savedChannels) {
      try {
        setChannelsList(JSON.parse(savedChannels));
      } catch (error) {
        sessionStorage.removeItem("channelsList");
      }
    }
  }, []);

  // Save Selected channels
  useEffect(() => {
    if (channelsList) {
      sessionStorage.setItem("channelsList", JSON.stringify(channelsList));
    } else {
      sessionStorage.removeItem("channelsList");
    }
  }, [channelsList]);

  const contextValue = useMemo(
    () => ({
      channelsList,
      setChannelsList,
    }),
    [channelsList],
  );

  return (
    <ChannelsContext.Provider value={contextValue}>
      {children}
    </ChannelsContext.Provider>
  );
}

export function useChannels() {
  const context = useContext(ChannelsContext);
  if (!context) {
    throw new Error("useChannels must be used within a ChannelsProvider");
  }
  return context;
}
