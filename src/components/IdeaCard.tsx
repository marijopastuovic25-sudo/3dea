import React, { useState } from 'react';
import { Bookmark, Check, Clock, Minus, RotateCcw, Share2, Trash2, Zap } from 'lucide-react';
import type { Idea } from '../types';
import { CATEGORY_MAP } from '../data/ideas';
import { CategoryIcon } from './CategoryIcon';

interface IdeaCardProps {
  idea: Idea;
  variant: 'generated' | 'now' | 'done' | 'later';
  index?: number;
  onActionNow?: (ideaId: string) => void;
  onActionLater?: (ideaId: string) => void;
  onActionReject?: (ideaId: string) => void;
  onComplete?: (ideaId: string) => void;
  onRemove?: (ideaId: string) => void;
  onRestore?: (ideaId: string) => void;
  onShare?: (idea: Idea) => void;
}

export const IdeaCard: React.FC<IdeaCardProps> = ({
  idea,
  variant,
  index = 0,
  onActionNow,
  onActionLater,
  onActionReject,
  onComplete,
  onRemove,
  onRestore,
  onShare
}) => {
  const [exiting, setExiting] = useState<'now' | 'later' | 'reject' | null>(null);
  const category = CATEGORY_MAP[idea.category];

  const handleGeneratedAction = (kind: 'now' | 'later' | 'reject') => {
    if (exiting) return;
    setExiting(kind);
    window.setTimeout(() => {
      if (kind === 'now') onActionNow?.(idea.id);
      if (kind === 'later') onActionLater?.(idea.id);
      if (kind === 'reject') onActionReject?.(idea.id);
    }, 240);
  };

  return (
    <article
      className={`idea-card ${variant === 'generated' ? 'is-enter' : ''} ${
        exiting ? `is-exit is-exit-${exiting}` : ''
      } ${variant === 'done' ? 'is-done' : ''}`}
      style={{
        animationDelay: variant === 'generated' ? `${index * 90}ms` : '0ms'
      }}
    >
      <div className="idea-card-meta">
        <span
          className="category-badge"
          style={{
            color: category.accent,
            backgroundColor: category.softBg
          }}
        >
          <CategoryIcon category={idea.category} size={13} />
          <span>{category.label}</span>
        </span>
        <div className="idea-meta-right">
          <span className="duration-pill">
            <Clock size={12} aria-hidden="true" />
            <span>{idea.duration}</span>
          </span>
          {onShare && (
            <button
              type="button"
              className="card-share-btn"
              onClick={() => onShare(idea)}
              aria-label="Podijeli ideju"
              title="Podijeli ideju"
            >
              <Share2 size={16} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <h3 className="idea-title">{idea.title}</h3>
      <p className="idea-description">{idea.description}</p>

      {variant === 'generated' && (
        <div className="idea-actions" role="group" aria-label={`Radnje za ideju ${idea.title}`}>
          <button
            type="button"
            className="action-btn action-now"
            onClick={() => handleGeneratedAction('now')}
            aria-label="Pokušat ću sada"
            title="Pokušat ću sada"
          >
            <Zap size={17} aria-hidden="true" />
            <span>Sada</span>
          </button>

          <button
            type="button"
            className="action-btn action-later"
            onClick={() => handleGeneratedAction('later')}
            aria-label="Pokušat ću kasnije"
            title="Pokušat ću kasnije"
          >
            <Bookmark size={17} aria-hidden="true" />
            <span>Kasnije</span>
          </button>

          <button
            type="button"
            className="action-btn action-reject"
            onClick={() => handleGeneratedAction('reject')}
            aria-label="Odbaci ideju"
            title="Odbaci"
          >
            <Minus size={19} strokeWidth={2.6} aria-hidden="true" />
          </button>
        </div>
      )}

      {variant === 'now' && (
        <div className="idea-actions idea-actions-saved">
          <button
            type="button"
            className="action-btn action-complete"
            onClick={() => onComplete?.(idea.id)}
            aria-label={`Označi "${idea.title}" kao završeno`}
          >
            <Check size={17} strokeWidth={2.5} aria-hidden="true" />
            <span>Završeno</span>
          </button>
          <button
            type="button"
            className="action-btn action-later"
            onClick={() => onActionLater?.(idea.id)}
            aria-label="Prebaci za kasnije"
            title="Prebaci za kasnije"
          >
            <Bookmark size={16} aria-hidden="true" />
            <span>Kasnije</span>
          </button>
          <button
            type="button"
            className="action-btn action-reject"
            onClick={() => onRemove?.(idea.id)}
            aria-label="Ukloni ideju"
            title="Ukloni"
          >
            <Trash2 size={16} aria-hidden="true" />
          </button>
        </div>
      )}

      {variant === 'done' && (
        <div className="idea-actions idea-actions-saved">
          <span className="done-badge">
            <Check size={14} strokeWidth={2.6} aria-hidden="true" />
            <span>Ostvareno!</span>
          </span>
          <div className="done-actions-right">
            <button
              type="button"
              className="action-icon-btn"
              onClick={() => onRestore?.(idea.id)}
              aria-label="Vrati u aktivne"
              title="Vrati u aktivne"
            >
              <RotateCcw size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="action-icon-btn"
              onClick={() => onRemove?.(idea.id)}
              aria-label="Ukloni ideju"
              title="Ukloni"
            >
              <Trash2 size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {variant === 'later' && (
        <div className="idea-actions idea-actions-saved">
          <button
            type="button"
            className="action-btn action-now"
            onClick={() => onActionNow?.(idea.id)}
            aria-label="Pokreni sada"
          >
            <Zap size={17} aria-hidden="true" />
            <span>Pokreni sada</span>
          </button>
          <button
            type="button"
            className="action-btn action-reject"
            onClick={() => onRemove?.(idea.id)}
            aria-label="Ukloni ideju"
            title="Ukloni"
          >
            <Trash2 size={16} aria-hidden="true" />
          </button>
        </div>
      )}
    </article>
  );
};
