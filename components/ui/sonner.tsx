"use client";

import { useTheme } from "next-themes";
import { Toaster as SonnerToaster } from "sonner";

export function Toaster(props: any) {
  const { theme } = useTheme();

  return (
    <SonnerToaster
      theme={(theme === "system" ? "system" : theme) as any}
      {...props}
    />
  );
}

