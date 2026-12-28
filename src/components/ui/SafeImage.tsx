import { useState } from "react";

export interface SafeImageProps {
  src: string;
  alt: string;
  fallbackLabel: string;
  accentColor?: string;
  width: number;
  height: number;
  priority?: boolean;
  className?: string;
  fallbackClassName?: string;
}

function getInitials(label: string): string {
  const words = label.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "KL";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

export function SafeImage({
  src,
  alt,
  fallbackLabel,
  accentColor = "#1B1613",
  width,
  height,
  priority = false,
  className = "",
  fallbackClassName = "",
}: SafeImageProps) {
  // Simpan URL yang gagal agar otomatis reset jika prop src berubah.
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const showFallback = !src || failedSrc === src;

  if (showFallback) {
    return (
      <div
        role="img"
        aria-label={alt}
        style={{ backgroundColor: accentColor, aspectRatio: `${width} / ${height}` }}
        className={`flex items-center justify-center select-none text-white ${fallbackClassName} ${className}`.trim()}
      >
        <span className="font-serif text-2xl font-semibold tracking-tight">
          {getInitials(fallbackLabel)}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : undefined}
      onError={() => setFailedSrc(src)}
      className={className}
    />
  );
}