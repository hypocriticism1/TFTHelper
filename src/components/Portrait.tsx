import { useState } from "react";

export function Portrait({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return <span className="portrait-fallback">{alt.slice(0, 1)}</span>;
  }
  return <img src={src} alt="" draggable={false} onError={() => setFailed(true)} />;
}
