import { useEffect, useState } from "react";
import { cachedIcon, peekIcon } from "../icons.ts";

export function Portrait({ src, alt, size = 48 }: { src: string; alt: string; size?: number }) {
  const [url, setUrl] = useState<string | null>(() => peekIcon(src, size));
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let alive = true;
    const known = peekIcon(src, size);
    if (known) {
      setUrl(known);
      setFailed(false);
      return () => {
        alive = false;
      };
    }
    setUrl(null);
    setFailed(false);
    cachedIcon(src, size).then(
      (next) => {
        if (alive) setUrl(next);
      },
      () => {
        if (alive) setFailed(true);
      },
    );
    return () => {
      alive = false;
    };
  }, [src, size]);

  if (failed || !src) return <span className="portrait-fallback">{alt.slice(0, 1)}</span>;
  if (!url) return <span className="portrait-fallback" aria-hidden="true" />;
  return <img src={url} alt="" width={size} height={size} draggable={false} decoding="async" />;
}
