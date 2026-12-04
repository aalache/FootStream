"use client";

import { currentStream } from "@/context/CurrentStreamSignal";
import Watch from "./Watch";

interface Props {
  stream_url: string;
}

const ClientLivePage = ({ stream_url }: Props) => {
  //   const streamUrl = `${process.env.XTREAM_BASE_URL}/live/${process.env.XTREAM_USERNAME}/${process.env.XTREAM_PASSWORD}/${stream_id}.m3u8`;


  if (!currentStream.value) {
    return <p>Please select a channel first.</p>;
  }

  stream_url += `/${currentStream.value.stream_id}.m3u8`;

  return <Watch stream_url={stream_url} />;
};

export default ClientLivePage;
