import { useEffect, useRef, useState } from "react";
import { AlertTriangle, Check, Copy, ExternalLink, X } from "lucide-react";
import { STORE_CONFIG } from "../../data/storeConfig";
import { trapDialogFocus } from "../../lib/focusTrap";

export interface WhatsAppPreviewModalProps {
  isOpen: boolean;
  message: string;
  whatsappUrl: string;
  truncated: boolean;
  onClose: () => void;
}

export function WhatsAppPreviewModal({
  isOpen,
  message,
  whatsappUrl,
  truncated,
  onClose,
}: WhatsAppPreviewModalProps) {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "fallback">(
    "idle"
  );
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!isOpen) {
      setCopyState("idle");
      return;
    }

    const opener =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      trapDialogFocus(event, panelRef.current);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      if (opener?.isConnected) {
        opener.focus();
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(message);
        setCopyState("copied");
        return;
      }
      throw new Error("Clipboard API tidak tersedia");
    } catch {
      setCopyState("fallback");
      requestAnimationFrame(() => {
        textareaRef.current?.focus();
        textareaRef.current?.select();
      });
    }
  };

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-[#12110f]/60 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wa-preview-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        className="flex max-h-[90vh] w-full max-w-lg flex-col rounded-[var(--radius-panel)] border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-primary)] shadow-[var(--shadow-floating)]"
        data-lenis-prevent
      >
        <div className="flex items-start justify-between gap-3 border-b border-[var(--border-hairline)] px-5 py-4">
          <div>
            <h2
              id="wa-preview-title"
              className="font-display text-xl font-normal text-[var(--text-primary)]"
            >
              Pratinjau pesan WhatsApp
            </h2>
            <p className="mt-0.5 text-xs text-[var(--text-muted)]">
              Periksa isi pesan sebelum menyalin atau membuka WhatsApp.
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-control)] border border-[var(--border-hairline)] text-[var(--text-primary)] transition-colors duration-[160ms] hover:bg-[var(--bg-raised)]"
            aria-label="Tutup pratinjau pesan WhatsApp"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
          <div className="rounded-[var(--radius-control)] border border-[var(--border-hairline)] bg-[var(--bg-raised)] px-3 py-2.5 text-xs text-[var(--text-secondary)]">
            {STORE_CONFIG.whatsappLabel} untuk studi kasus ITC 9.0.
          </div>

          {truncated && (
            <div
              role="alert"
              className="flex gap-2.5 rounded-[var(--radius-control)] border border-[var(--border-strong)] bg-[var(--bg-raised)] p-3 text-xs text-[var(--color-negative-light)]"
            >
              <AlertTriangle
                className="mt-0.5 h-4 w-4 shrink-0"
                aria-hidden="true"
              />
              <p>
                Pesan terlalu panjang untuk tautan WhatsApp otomatis sehingga
                dipersingkat. Tekan Salin pesan untuk menempel versi lengkap.
              </p>
            </div>
          )}

          <div className="space-y-1.5">
            <label
              htmlFor="wa-preview-message"
              className="block text-xs font-medium text-[var(--text-secondary)]"
            >
              Isi pesan pesanan
            </label>
            <textarea
              id="wa-preview-message"
              ref={textareaRef}
              readOnly
              value={message}
              rows={10}
              className="w-full resize-none rounded-[var(--radius-control)] border border-[var(--border-strong)] bg-[var(--bg-page)] p-3 text-sm leading-relaxed text-[var(--text-primary)]"
            />
          </div>

          {copyState === "copied" && (
            <p
              role="status"
              className="text-xs font-medium text-[var(--color-positive-light)]"
            >
              Pesan berhasil disalin ke papan klip.
            </p>
          )}
          {copyState === "fallback" && (
            <p
              role="status"
              className="text-xs font-medium text-[var(--color-negative-light)]"
            >
              Salin otomatis tidak diizinkan browser. Teks sudah dipilih, tekan
              Ctrl+C atau tahan untuk menyalin manual.
            </p>
          )}
        </div>

        <div className="flex flex-col-reverse gap-2 border-t border-[var(--border-hairline)] px-5 py-4 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-[var(--radius-control)] border border-[var(--border-strong)] bg-[var(--bg-raised)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors duration-[160ms] hover:bg-[var(--bg-page)]"
          >
            {copyState === "copied" ? (
              <Check className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{copyState === "copied" ? "Tersalin" : "Salin pesan"}</span>
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-[var(--radius-control)] bg-[var(--accent-bg)] px-4 py-2 text-sm font-medium text-[#fdfbf7] transition-colors duration-[160ms] hover:bg-[var(--accent-bg-hover)] active:bg-[var(--accent-bg-active)]"
          >
            <span>Buka WhatsApp</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}