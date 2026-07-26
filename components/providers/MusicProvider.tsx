"use client";

import { createContext, type PropsWithChildren, useContext } from "react";
import { invitationContent } from "@/config/content";
import { useAudioPlayer } from "@/hooks/useAudioPlayer";

type MusicContextValue = ReturnType<typeof useAudioPlayer>;

const MusicContext = createContext<MusicContextValue | null>(null);

export function MusicProvider({ children }: PropsWithChildren) {
  const player = useAudioPlayer(invitationContent.music.src);
  return <MusicContext.Provider value={player}>{children}</MusicContext.Provider>;
}

export function useMusic() {
  const context = useContext(MusicContext);
  if (!context) {
    throw new Error("useMusic must be used inside MusicProvider");
  }
  return context;
}
