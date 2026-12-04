
"use client";

import { isEmpty } from "@/lib/helspers";
import { effect, signal } from "@preact/signals-react";


export const channelsList = signal<Channel[]>([]);
const STORAGE_KEY = "channelsList";


function getChannelsList(): Channel[] | null {
  if(typeof window == "undefined") return null;

  const storedData = sessionStorage.getItem(STORAGE_KEY);

  if(!storedData) return null;

  try {
    const data = JSON.parse(storedData);
    return isEmpty(data) ? null : data;
  } catch (error) {
    sessionStorage.removeItem(STORAGE_KEY);
    return null
  }
}


export function initializeChannelsList(){
  const initialList = getChannelsList();
  if(initialList !== null ) channelsList.value = initialList;

  effect(() => {
  
    if(typeof window === "undefined") return;
    
    const channels = channelsList.value;
  
    if(channels){
      sessionStorage.setItem(STORAGE_KEY,JSON.stringify(channels));
    }else{
      sessionStorage.removeItem(STORAGE_KEY);
    }
  });
}

