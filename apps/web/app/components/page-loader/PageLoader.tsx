"use client";

import { useEffect, useState } from "react";
import { Loader } from "../shared/loader/loader";

const MIN_VISIBLE_MS = 800; // avoid a flash if the page loads instantly
const FADE_MS = 400; // must match the CSS transition

export function PageLoader() {
  const [hiding, setHiding] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    let hideTimer: ReturnType<typeof setTimeout>;
    let removeTimer: ReturnType<typeof setTimeout>;

    const finish = () => {
      // performance.now() = ms since the page started loading
      const wait = Math.max(0, MIN_VISIBLE_MS - performance.now());
      hideTimer = setTimeout(() => {
        setHiding(true);
        removeTimer = setTimeout(() => setRemoved(true), FADE_MS);
      }, wait);
    };

    if (document.readyState === "complete") {
      finish();
    } else {
      window.addEventListener("load", finish, { once: true });
    }

    return () => {
      window.removeEventListener("load", finish);
      clearTimeout(hideTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (removed) return null;

  return (
    <div
      className={`loader-screen h-screen flex items-center justify-center ${hiding ? "loader-screen--hide" : ""}`}
    >
      <Loader size="lg" />
    </div>
  );
}
