"use client";

import { useChannels } from "@/context/ChannelsListContext";
import { useSelectedStream } from "@/context/SelectedStreamContext";
import { useCategoryChannels } from "@/hooks/useCategoryChannels";
import { Signal, useSignal } from "@preact/signals-react";
import { useVirtualizer } from "@tanstack/react-virtual";
import { memo, useEffect, useRef } from "react";
import ChannelCard from "./ChannelCard";
import { useSignals } from "@preact/signals-react/runtime";

interface channelsProps {
  categoryId: Signal<string>;
}

const Channels = ({ categoryId }: channelsProps) => {
  const { setChannelsList } = useChannels();
  const { setSelectedStream, selectedStream } = useSelectedStream();
  const parentRef = useRef<HTMLDivElement>(null);

  // Fetch Category Channels
  const EMPTY_CHANNELS: Channel[] = [];
  const {
    data: channels = EMPTY_CHANNELS,
    isLoading: channelsLoading,
    isError: channelsError,
  } = useCategoryChannels(categoryId.value);

  // Synchronize context
  useEffect(() => {
    if (channels.length > 0) setChannelsList(channels);
  }, [channels]);

  //   Virtulize channels list
  //   const ITEM_SIZE = 72;
  //   const virtualizer = useVirtualizer({
  //     count: channels.length,
  //     getScrollElement: () => parentRef.current,
  //     estimateSize: () => ITEM_SIZE,
  //     overscan: 10,
  //     getItemKey: (index) => channels[index].stream_id,
  //   });

  useSignals();

  return (
    <div
      ref={parentRef}
      className="col-span-7 pt-20 pb-20  px-5  min-h-screen overflow-y-scroll scrollbar-none  space-y-5"
    >
      <h1 className="text-xl font-bold ">Channels</h1>

      {channelsLoading ? (
        <div>
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-neon-green mx-auto"></div>
          <p className="text-sm text-neon-green text-center w-ful p-3 ">
            Loading channels...
          </p>
        </div>
      ) : (
        <div className="space-y-2 ">
          {/* {virtualizer.getVirtualItems().map((virtualItem) => {
            const channel = channels[virtualItem.index];
            return (
              <ChannelCard
                key={virtualItem.key}
                channel={channel}
                isSelected={selectedStream?.stream_id === channel.stream_id}
                setSelectedStream={setSelectedStream}
              />
            );
          })} */}
          {channels.map((channel) => {
            // const channel = channels[virtualItem.index];
            return (
              <ChannelCard
                key={channel.stream_id}
                channel={channel}
                isSelected={selectedStream?.stream_id === channel.stream_id}
                setSelectedStream={setSelectedStream}
              />
            );
          })}
        </div>
      )}

      {channelsError && (
        <div className="w-full border border-red-600/50 p-5 rounded-md bg-red-500/20">
          <p className="text-sm text-red-400">Error try another time </p>
        </div>
      )}
    </div>
  );
};

export default Channels;
