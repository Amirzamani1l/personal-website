"use client";

import { Volume2Icon } from "lucide-react";

import { useSound } from "@/hooks/use-sound";
import { cn } from "@/lib/utils";

export function PronounceMyName({
  className,
  name,
  namePronunciationUrl,
}: {
  className?: string;
  name: string;
  namePronunciationUrl?: string;
}) {
  const play = useSound(namePronunciationUrl ?? "");

  const handleClick = () => {
    if (namePronunciationUrl) {
      play();
      return;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(name);
      utterance.lang = "en-US";
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <button
      type="button"
      title={`Pronounce: ${name}`}
      className={cn(
        "relative text-muted-foreground transition-[color,scale] select-none hover:text-foreground active:scale-[0.9]",
        "after:absolute after:-inset-1",
        className
      )}
      onClick={handleClick}
    >
      <Volume2Icon className="size-[0.6em]" />
      <span className="sr-only">Pronounce my name</span>
    </button>
  );
}
