import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

/**
 * Looping background music. Phones only allow sound after a real tap, so it starts on the first tap
 * anywhere (e.g. "निमंत्रण खोलें"), and the button always lets the visitor start or stop it.
 */
export default function BackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const chose = useRef(false); // the visitor used the button, so stop auto-starting

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) audio.volume = 0.4;
    const onFirstTap = () => {
      if (!chose.current) audioRef.current?.play().catch(() => {});
    };
    window.addEventListener("click", onFirstTap, { once: true });
    return () => window.removeEventListener("click", onFirstTap);
  }, []);

  const toggle = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    chose.current = true;
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) audio.play().catch(() => {});
    else audio.pause();
  };

  const Icon = playing ? Volume2 : VolumeX;
  return (
    <>
      <audio
        ref={audioRef}
        src="/audio/music.mp3"
        loop
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        onClick={toggle}
        className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-3 z-[100] flex h-11 items-center gap-2 rounded-full border border-secondary/75 bg-card/95 px-4 text-sm text-primary shadow-md"
      >
        <Icon aria-hidden="true" className="size-5" strokeWidth={1.6} />
        {playing ? "संगीत बंद करें" : "संगीत चालू करें"}
      </button>
    </>
  );
}
