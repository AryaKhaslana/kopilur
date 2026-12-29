export interface StoreLiveStatus {
  isOpen: boolean;
  label: string;
  detail: string;
}

const OPEN_HOUR = 8;
const CLOSE_HOUR = 22;

/**
 * Menghitung status buka KOPILUR berdasarkan waktu lokal WIB (Asia/Jakarta).
 * Tanpa backend — murni dari jam perangkat pengguna.
 */
export function getStoreLiveStatus(now: Date = new Date()): StoreLiveStatus {
  let hour = now.getHours();
  let minute = now.getMinutes();

  try {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Jakarta",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).formatToParts(now);
    const h = Number(parts.find((p) => p.type === "hour")?.value);
    const m = Number(parts.find((p) => p.type === "minute")?.value);
    if (!Number.isNaN(h) && !Number.isNaN(m)) {
      hour = h % 24;
      minute = m;
    }
  } catch {
    // Fallback ke jam lokal perangkat bila Intl timeZone tidak didukung.
  }

  const totalMinutes = hour * 60 + minute;
  const openMinutes = OPEN_HOUR * 60;
  const closeMinutes = CLOSE_HOUR * 60;

  if (totalMinutes >= openMinutes && totalMinutes < closeMinutes) {
    return {
      isOpen: true,
      label: "Sedang buka",
      detail: "Tutup pukul 22.00 WIB",
    };
  }

  return {
    isOpen: false,
    label: "Sedang tutup",
    detail: "Buka kembali pukul 08.00 WIB",
  };
}
