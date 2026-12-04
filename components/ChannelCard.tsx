import { currentStream } from "@/context/CurrentStreamSignal";
import Image from "next/image";
import Link from "next/link";
import { memo } from "react";

interface ChannelCardProps {
  channel: Channel;
  isSelected: Boolean;
}

const ChannelCard = ({
  channel,
  isSelected,
}: ChannelCardProps) => {
  if (!channel) {
    return null;
  }
  const { name, stream_icon } = channel;

  const handleChannelClick = () => {
    currentStream.value = channel;
  }

  return (
    <Link
      href={`/live`}
      className={`flex h-18 items-center justify-between space-y-2 rounded-md p-3 border border-slate-800/50  gap-2 ${isSelected ? "bg-neon-green/20 border-neon-green" : ""}`}
      onClick={handleChannelClick}
    >
      <div className="flex items-center gap-2">
        {stream_icon && (
          <Image
            src={String(stream_icon)}
            alt="channel icon"
            width={45}
            height={45}
            className="h-auto w-auto"
          />
        )}
        <h1>{name}</h1>
      </div>
      <div className="px-3 py-1.5 rounded-md bg-neon-green/10 text-neon-green text-sm flex items-center gap-2">
        <div className="w-2 h-2 bg-neon-green rounded-full animate-ping "></div>
        <span>Live</span>
      </div>
    </Link>
  );
};

export default memo(ChannelCard, (prevProps, nextProps) => {
  return (
    prevProps.channel.stream_id === nextProps.channel.stream_id &&
    prevProps.isSelected === nextProps.isSelected 
  );
});
