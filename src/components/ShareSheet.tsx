import React, { useEffect } from 'react';
import {
  Copy,
  Mail,
  MessageCircle,
  MessageSquare,
  Phone,
  Send,
  Share2,
  X
} from 'lucide-react';

interface ShareSheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  text: string;
  url: string;
  onCopied: () => void;
}

export const ShareSheet: React.FC<ShareSheetProps> = ({
  open,
  onClose,
  title,
  text,
  url,
  onCopied
}) => {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const fullText = `${text}\n${url}`;
  const canNativeShare =
    typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(fullText);
      } else {
        throw new Error('Clipboard API unavailable');
      }
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = fullText;
      textarea.setAttribute('readonly', 'true');
      textarea.style.position = 'fixed';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
      } finally {
        document.body.removeChild(textarea);
      }
    }
    onCopied();
    onClose();
  };

  const handleNativeShare = async () => {
    try {
      await navigator.share({ title: '3dea', text, url });
      onClose();
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') return;
    }
  };

  return (
    <div
      className="share-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="share-sheet"
        role="dialog"
        aria-modal="true"
        aria-label="Podijeli"
      >
        <div className="share-handle" aria-hidden="true" />

        <div className="share-header">
          <div className="share-header-text">
            <h2 className="share-title">Podijeli</h2>
            <p className="share-subtitle">{title}</p>
          </div>
          <button
            type="button"
            className="share-close-icon"
            onClick={onClose}
            aria-label="Zatvori"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="share-grid">
          <button
            type="button"
            className="share-option"
            onClick={() => {
              window.open(
                `https://wa.me/?text=${encodeURIComponent(fullText)}`,
                '_blank',
                'noopener,noreferrer'
              );
              onClose();
            }}
          >
            <span className="share-circle share-whatsapp">
              <MessageCircle size={24} aria-hidden="true" />
            </span>
            <span className="share-label">WhatsApp</span>
          </button>

          <button
            type="button"
            className="share-option"
            onClick={() => {
              window.location.href = `viber://forward?text=${encodeURIComponent(fullText)}`;
              onClose();
            }}
          >
            <span className="share-circle share-viber">
              <Phone size={22} aria-hidden="true" />
            </span>
            <span className="share-label">Viber</span>
          </button>

          <button
            type="button"
            className="share-option"
            onClick={() => {
              window.open(
                `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
                '_blank',
                'noopener,noreferrer'
              );
              onClose();
            }}
          >
            <span className="share-circle share-telegram">
              <Send size={22} aria-hidden="true" />
            </span>
            <span className="share-label">Telegram</span>
          </button>

          <button
            type="button"
            className="share-option"
            onClick={() => {
              window.location.href = `mailto:?subject=${encodeURIComponent(
                '3dea – ' + title
              )}&body=${encodeURIComponent(text + '\n\n' + url)}`;
              onClose();
            }}
          >
            <span className="share-circle share-email">
              <Mail size={22} aria-hidden="true" />
            </span>
            <span className="share-label">E-mail</span>
          </button>

          <button
            type="button"
            className="share-option"
            onClick={() => {
              window.location.href = `sms:?&body=${encodeURIComponent(text + ' ' + url)}`;
              onClose();
            }}
          >
            <span className="share-circle share-sms">
              <MessageSquare size={22} aria-hidden="true" />
            </span>
            <span className="share-label">SMS</span>
          </button>

          <button
            type="button"
            className="share-option"
            onClick={() => {
              void handleCopy();
            }}
          >
            <span className="share-circle share-copy">
              <Copy size={22} aria-hidden="true" />
            </span>
            <span className="share-label">Kopiraj</span>
          </button>

          {canNativeShare && (
            <button
              type="button"
              className="share-option"
              onClick={() => {
                void handleNativeShare();
              }}
            >
              <span className="share-circle share-more">
                <Share2 size={22} aria-hidden="true" />
              </span>
              <span className="share-label">Više…</span>
            </button>
          )}
        </div>

        <button
          type="button"
          className="share-cancel-btn"
          onClick={onClose}
        >
          Zatvori
        </button>
      </div>
    </div>
  );
};
