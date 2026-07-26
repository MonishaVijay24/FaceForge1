"use client";

import type { PropsWithChildren } from "react";
import { LenisProvider } from "@/components/providers/LenisProvider";
import { MotionConfigProvider } from "@/components/providers/MotionConfigProvider";
import { MusicProvider } from "@/components/providers/MusicProvider";

export function AppProviders({ children }: PropsWithChildren) {
  return (
    <MotionConfigProvider>
      <LenisProvider>
        <MusicProvider>{children}</MusicProvider>
      </LenisProvider>
    </MotionConfigProvider>
  );
}
