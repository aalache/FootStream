"use client";

import { isEmpty } from "@/lib/helspers";
import { effect, signal } from "@preact/signals-react";


export const currentStream = signal<Channel>({} as Channel);
const STORAGE_KEY ="currentStream"


function getInitialStream(): Channel|null {
    if(typeof window == "undefined") return null;
    
    const storedData = sessionStorage.getItem(STORAGE_KEY);

    if(!storedData) return null ;

    try {
        const data = JSON.parse(storedData);
        return isEmpty(data) ? null :data;
    } catch (error) {
        sessionStorage.removeItem(STORAGE_KEY);
        return null;
    }
}

export function initializeCurrentStream(){

    const initialStream = getInitialStream();
    if(initialStream !== null) currentStream.value = initialStream;
    
    effect(() => {
        if(typeof window === "undefined") return;
          
        const stream = currentStream.value;
    
        
        if(stream){
            sessionStorage.setItem(STORAGE_KEY,JSON.stringify(stream));
        }else{
            sessionStorage.removeItem(STORAGE_KEY);
        }
    })
}