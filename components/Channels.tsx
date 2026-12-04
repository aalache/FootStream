"use client";

// import { useChannels } from "@/context/ChannelsListContext";
import { useCategoryChannels } from "@/hooks/useCategoryChannels";
import { useEffect, useRef } from "react";
import ChannelCard from "./ChannelCard";
import { useSignals } from "@preact/signals-react/runtime";
import { categoryId } from "@/app/categories/page";
import { channelsList, initializeChannelsList } from "@/context/ChannelsListSignal";
import { currentStream } from "@/context/CurrentStreamSignal";



const Channels = () => {
  // const { setChannelsList } = useChannels();
  const parentRef = useRef<HTMLDivElement>(null);

  // Fetch Category Channels
  const EMPTY_CHANNELS: Channel[] = [];
  const {
    data: channels = EMPTY_CHANNELS,
    isLoading: channelsLoading,
    isError: channelsError,
  } = useCategoryChannels(categoryId.value);

  useEffect(() => {
    initializeChannelsList();
  },[])

  useEffect(() => {
    if(channels) channelsList.value = channels;
  },[channels])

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
          {channels.map((channel) => {
            return (
              <ChannelCard
                key={channel.stream_id}
                channel={channel}
                isSelected={channel.stream_id === currentStream.value.stream_id}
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
