import React from 'react';
import { Bookmark, Lightbulb, Zap } from 'lucide-react';
import type { TabId } from '../types';

interface BottomNavProps {
  activeTab: TabId;
  onChange: (tab: TabId) => void;
  nowCount: number;
  laterCount: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onChange,
  nowCount,
  laterCount
}) => {
  return (
    <nav className="bottom-nav" aria-label="Glavna navigacija">
      <div className="bottom-nav-inner">
        <button
          id="nav-generate"
          type="button"
          className={`nav-item ${activeTab === 'generate' ? 'is-active' : ''}`}
          onClick={() => onChange('generate')}
          aria-current={activeTab === 'generate' ? 'page' : undefined}
        >
          <span className="nav-icon-wrap">
            <Lightbulb size={21} aria-hidden="true" />
          </span>
          <span className="nav-label">Generiraj</span>
        </button>

        <button
          id="nav-now"
          type="button"
          className={`nav-item ${activeTab === 'now' ? 'is-active' : ''}`}
          onClick={() => onChange('now')}
          aria-current={activeTab === 'now' ? 'page' : undefined}
        >
          <span className="nav-icon-wrap">
            <Zap size={21} aria-hidden="true" />
            {nowCount > 0 && <span className="nav-badge">{nowCount}</span>}
          </span>
          <span className="nav-label">Sada</span>
        </button>

        <button
          id="nav-later"
          type="button"
          className={`nav-item ${activeTab === 'later' ? 'is-active' : ''}`}
          onClick={() => onChange('later')}
          aria-current={activeTab === 'later' ? 'page' : undefined}
        >
          <span className="nav-icon-wrap">
            <Bookmark size={21} aria-hidden="true" />
            {laterCount > 0 && <span className="nav-badge">{laterCount}</span>}
          </span>
          <span className="nav-label">Kasnije</span>
        </button>
      </div>
    </nav>
  );
};
