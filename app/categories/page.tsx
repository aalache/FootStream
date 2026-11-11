"use client";
import { useEffect, useRef, useState } from "react";
import CategoryCard from "@/components/CategoryCard";
import ChannelCard from "@/components/ChannelCard";
import { useChannels } from "@/context/ChannelsContext";
import { useCategories } from "@/hooks/useCategories";
import { useCategoryChannels } from "@/hooks/useCategoryChannels";
import { useVirtualizer } from "@tanstack/react-virtual";

const CategoriesPage = () => {
  const { setChannelsList, setSelectedStream, selectedStream } = useChannels();

  const [categoryId, setCategoryId] = useState("");
  const parentRef = useRef<HTMLDivElement>(null);

  // Fetch Categories
  const {
    data: categories = [],
    isLoading: categoriesLoading,
    isError: categoriesError,
  } = useCategories();

  // Select first Category automatically
  useEffect(() => {
    if (!categoryId && categories.length > 0) {
      setCategoryId(categories[0].category_id);
    }
  }, [categories]);

  // Fetch Category Channels
  const {
    data: channels = [],
    isLoading: channelsLoading,
    isError: channelsError,
  } = useCategoryChannels(categoryId);

  // Synchronize context
  useEffect(() => {
    if (channels.length > 0) setChannelsList(channels);
  }, [channels]);

  // Virtulize channels list
  const ITEM_SIZE = 72;
  const virtualizer = useVirtualizer({
    count: channels.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => ITEM_SIZE,
    overscan: 5,
    getItemKey: (index) => channels[index].stream_id,
  });

  // console.log({
  //   totalChannels: channels.length,
  //   renderedItems: virtualizer.getVirtualItems().length,
  //   totalSize: virtualizer.getTotalSize(),
  //   scrollElement: parentRef.current,
  // });

  return (
    <main className="relative h-screen overflow-y-hidden scrollbar-none px-12 w-full grid grid-cols-10">
      {/* Categories Sidebar */}
      <div className="h-screen sticky inset-0 overflow-y-scroll scrollbar-none col-span-3 pt-20 pb-5  pr-5 border-r-[2.5px] border-slate-800/10 space-y-5">
        <h1 className="text-xl font-bold">Categories</h1>
        {categoriesLoading ? (
          <div>
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-neon-green mx-auto"></div>
            <p className="text-sm text-neon-green text-center w-ful p-3 ">
              Loading channels...
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {categories.map((category) => (
              <CategoryCard
                key={category.category_id}
                name={category.category_name}
                category_id={category.category_id}
                isSelected={category.category_id === categoryId}
                setCategoryId={setCategoryId}
              />
            ))}
          </div>
        )}
      </div>

      {/* Channels List */}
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
            {virtualizer.getVirtualItems().map((virtualItem) => {
              const channel = channels[virtualItem.index];
              return (
                <ChannelCard
                  key={virtualItem.key}
                  channel={channel}
                  isSelected={selectedStream?.stream_id === channel.stream_id}
                  setSelectedChannel={setSelectedStream}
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
    </main>
  );
};

export default CategoriesPage;
