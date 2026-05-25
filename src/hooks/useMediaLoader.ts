"use client";

import { useState, useEffect } from "react";

interface MediaLoaderResult {
  loaded: boolean;
  progress: number;
}

export function useMediaLoader(urls: string[]): MediaLoaderResult {
  const [loaded, setLoaded] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (urls.length === 0) {
      setLoaded(true);
      setProgress(1);
      return;
    }

    let completed = 0;
    let cancelled = false;

    const promises = urls.map((url) => {
      return new Promise<void>((resolve, reject) => {
        const isVideo =
          /\.(mp4|webm|ogg|mov|avi|mkv)(\?.*)?$/i.test(url) ||
          url.includes("video");

        if (isVideo) {
          const video = document.createElement("video");
          video.preload = "auto";
          video.muted = true;

          const handleCanPlay = () => {
            if (!cancelled) {
              completed++;
              setProgress(completed / urls.length);
            }
            resolve();
            cleanup();
          };

          const handleError = () => {
            if (!cancelled) {
              completed++;
              setProgress(completed / urls.length);
            }
            resolve();
            cleanup();
          };

          const cleanup = () => {
            video.removeEventListener("canplaythrough", handleCanPlay);
            video.removeEventListener("error", handleError);
          };

          video.addEventListener("canplaythrough", handleCanPlay);
          video.addEventListener("error", handleError);
          video.src = url;
          video.load();
        } else {
          const img = new Image();

          img.onload = () => {
            if (!cancelled) {
              completed++;
              setProgress(completed / urls.length);
            }
            resolve();
          };

          img.onerror = () => {
            if (!cancelled) {
              completed++;
              setProgress(completed / urls.length);
            }
            resolve();
          };

          img.src = url;
        }
      });
    });

    Promise.all(promises).then(() => {
      if (!cancelled) {
        setLoaded(true);
        setProgress(1);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [urls]);

  return { loaded, progress };
}
