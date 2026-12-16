"use client";

import { useState } from "react";
import { Pause, Play } from "./icons";

export function PauseButton({ pause, play }: { pause: string; play: string }) {
  const [off, setOff] = useState(false);
  return (
    <button
      type="button"
      className="pause"
      onClick={() => { document.documentElement.toggleAttribute("data-paused", !off); setOff(!off); }}
    >
      {off ? <Play /> : <Pause />}{off ? play : pause}
    </button>
  );
}
