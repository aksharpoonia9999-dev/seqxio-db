"use client";

import { useEffect, useState } from "react";
import { PauseIcon, PlayIcon, StopIcon } from "../common/Icons";

const pad = (n) => String(n).padStart(2, "0");

const TimeTracker = () => {
  const [seconds, setSeconds] = useState(0);   
  const [running, setRunning] = useState(false); 

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [running]);

  const stop = () => {
    setRunning(false);
    setSeconds(0);
  };

  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;

  return (
    <div className="flex min-h-56 flex-col justify-between rounded-20 bg-black bg-cover bg-center p-3.75 text-white bg-[url('/assets/images/png/bottom-bg.png')]">
      <h2 className="text-[18px] font-medium leading-100 sm:text-[19px]">
        Time Tracker
      </h2>
      <p
        className="text-center text-[44px] font-medium leading-100 tabular-nums"
        role="timer"
        aria-live="off"
      >
        {pad(h)}:{pad(m)}:{pad(s)}
      </p>
      <div className="flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setRunning((r) => !r)}
          aria-label={running ? "Pause timer" : "Start timer"}
          className="focus-ring cursor-pointer flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink"
        >
          {running ? <PauseIcon /> : <PlayIcon />}
        </button>
        <button
          type="button"
          onClick={stop}
          aria-label="Stop and reset timer"
          className="focus-ring flex cursor-pointer h-10 w-10 items-center justify-center rounded-full bg-status-red text-white"
        >
          <StopIcon />
        </button>
      </div>
    </div>
  );
};

export default TimeTracker;