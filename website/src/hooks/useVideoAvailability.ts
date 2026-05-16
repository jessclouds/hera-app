import { useEffect, useState } from "react";
import { assetPath } from "../utils/assets";

export function useVideoAvailability(videoSrc: string) {
  const [hasVideo, setHasVideo] = useState(false);
  const [isChecking, setIsChecking] = useState(true);
  const resolvedSrc = assetPath(videoSrc);

  useEffect(() => {
    let isMounted = true;

    setIsChecking(true);

    fetch(resolvedSrc, { method: "HEAD" })
      .then((response) => {
        const contentType = response.headers.get("content-type") ?? "";
        const looksLikeVideo =
          contentType.startsWith("video/") || contentType.includes("octet-stream");

        if (isMounted) {
          setHasVideo(response.ok && looksLikeVideo);
        }
      })
      .catch(() => {
        if (isMounted) {
          setHasVideo(false);
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsChecking(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [resolvedSrc]);

  return { hasVideo, isChecking, resolvedSrc };
}
