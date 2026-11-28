const memory = new Map<string, string>();
const pending = new Map<string, Promise<string>>();

function cacheKey(src: string, size: number): string {
  return `${size}\n${src}`;
}

/** A resized icon already decoded in this page, if one is ready. */
export function peekIcon(src: string, size: number): string | null {
  return memory.get(cacheKey(src, size)) ?? null;
}

/** Fetch the source once, store a small WebP, and reuse it on the next load. */
export function cachedIcon(src: string, size: number): Promise<string> {
  if (!src) return Promise.reject(new Error("empty icon"));
  const id = cacheKey(src, size);
  const hit = memory.get(id);
  if (hit) return Promise.resolve(hit);
  const existing = pending.get(id);
  if (existing) return existing;
  const job = resizeIcon(src, size).then((url) => {
    memory.set(id, url);
    pending.delete(id);
    return url;
  });
  pending.set(id, job);
  return job;
}

export function warmIcon(src: string, size: number): void {
  void cachedIcon(src, size).catch(() => undefined);
}

async function resizeIcon(src: string, size: number): Promise<string> {
  const request = new Request(`https://tft-icons.local/${size}/${encodeURIComponent(src)}`);
  const cache = await openCache();
  if (cache) {
    const cached = await cache.match(request);
    if (cached) return URL.createObjectURL(await cached.blob());
  }
  const response = await fetch(src);
  if (!response.ok) throw new Error(`icon ${response.status}`);
  const bitmap = await createImageBitmap(await response.blob());
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("canvas");
  const scale = Math.max(size / bitmap.width, size / bitmap.height);
  const width = bitmap.width * scale;
  const height = bitmap.height * scale;
  ctx.drawImage(bitmap, (size - width) / 2, (size - height) / 2, width, height);
  bitmap.close();
  const out = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("encode"))), "image/webp", 0.72);
  });
  if (cache) {
    await cache.put(request, new Response(out, { headers: { "Content-Type": out.type } })).catch(() => undefined);
  }
  return URL.createObjectURL(out);
}

async function openCache(): Promise<Cache | null> {
  if (typeof caches === "undefined") return null;
  return caches.open("tft-icons-v1").catch(() => null);
}
