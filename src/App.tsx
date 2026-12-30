import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Bookmark, ChevronDown, ChevronUp, Share2, Sparkles, Zap } from 'lucide-react';
import { CATEGORIES, IDEAS_BY_ID } from './data/ideas';
import type { CategoryId, Idea, PersistedState, TabId } from './types';
import { generateThreeIdeas, loadState, saveState } from './utils/storage';
import { TeslaBulbButton } from './components/TeslaBulbButton';
import { IdeaCard } from './components/IdeaCard';
import { BottomNav } from './components/BottomNav';
import { CategoryIcon } from './components/CategoryIcon';
import { ShareSheet } from './components/ShareSheet';

interface ShareTarget {
  title: string;
  text: string;
}

export const App: React.FC = () => {
  const [state, setState] = useState<PersistedState>(() => loadState());
  const [activeTab, setActiveTab] = useState<TabId>('generate');
  const [isBursting, setIsBursting] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [showDone, setShowDone] = useState(false);
  const [shareTarget, setShareTarget] = useState<ShareTarget | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const appUrl = useMemo(() => {
    if (typeof window === 'undefined') return '';
    return `${window.location.origin}${import.meta.env.BASE_URL}`;
  }, []);

  useEffect(() => {
    saveState(state);
  }, [state]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (message: string) => {
    setToast(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2400);
  };

  const vibrate = (ms = 18) => {
    try {
      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        navigator.vibrate(ms);
      }
    } catch {
      // Ignore unsupported vibration API errors
    }
  };

  const handleGenerate = () => {
    if (isBursting) return;
    vibrate(22);
    setIsBursting(true);

    // Light bloom peak -> reveal 3 fresh ideas
    window.setTimeout(() => {
      setState((prev) => {
        const nextIdeas = generateThreeIdeas(prev);
        return {
          ...prev,
          currentBatch: nextIdeas.map((i) => i.id),
          totalGenerated: prev.totalGenerated + 1
        };
      });
    }, 260);

    window.setTimeout(() => {
      setIsBursting(false);
    }, 780);
  };

  const handleToggleCategory = (catId: CategoryId | 'all') => {
    vibrate(10);
    setState((prev) => {
      if (catId === 'all') {
        return { ...prev, selectedCategories: [] };
      }
      const exists = prev.selectedCategories.includes(catId);
      const next = exists
        ? prev.selectedCategories.filter((c) => c !== catId)
        : [...prev.selectedCategories, catId];
      // If all 5 categories are individually selected, normalize back to empty ("Sve")
      return {
        ...prev,
        selectedCategories: next.length === CATEGORIES.length ? [] : next
      };
    });
  };

  const handleSaveNow = (ideaId: string) => {
    vibrate(16);
    setState((prev) => ({
      ...prev,
      currentBatch: prev.currentBatch.filter((id) => id !== ideaId),
      entries: {
        ...prev.entries,
        [ideaId]: {
          ideaId,
          status: 'now',
          updatedAt: Date.now()
        }
      }
    }));
    showToast('Spremljeno u „Sada”. Sretno!');
  };

  const handleSaveLater = (ideaId: string) => {
    vibrate(12);
    setState((prev) => ({
      ...prev,
      currentBatch: prev.currentBatch.filter((id) => id !== ideaId),
      entries: {
        ...prev.entries,
        [ideaId]: {
          ideaId,
          status: 'later',
          updatedAt: Date.now()
        }
      }
    }));
    showToast('Spremljeno za kasnije.');
  };

  const handleReject = (ideaId: string) => {
    vibrate(10);
    setState((prev) => ({
      ...prev,
      currentBatch: prev.currentBatch.filter((id) => id !== ideaId),
      entries: {
        ...prev.entries,
        [ideaId]: {
          ideaId,
          status: 'rejected',
          updatedAt: Date.now()
        }
      }
    }));
    showToast('Ideja odbačena.');
  };

  const handleComplete = (ideaId: string) => {
    vibrate(28);
    setState((prev) => ({
      ...prev,
      entries: {
        ...prev.entries,
        [ideaId]: {
          ideaId,
          status: 'done',
          updatedAt: Date.now(),
          completedAt: Date.now()
        }
      }
    }));
    showToast('Bravo! Još jedan mali projekt ostvaren!');
  };

  const handleRestoreNow = (ideaId: string) => {
    vibrate(12);
    setState((prev) => ({
      ...prev,
      entries: {
        ...prev.entries,
        [ideaId]: {
          ideaId,
          status: 'now',
          updatedAt: Date.now()
        }
      }
    }));
    showToast('Vraćeno u aktivne ideje.');
  };

  const handleRemoveEntry = (ideaId: string) => {
    vibrate(10);
    setState((prev) => {
      const nextEntries = { ...prev.entries };
      delete nextEntries[ideaId];
      return {
        ...prev,
        entries: nextEntries
      };
    });
    showToast('Uklonjeno s popisa.');
  };

  const handleShareIdea = (idea: Idea) => {
    vibrate(10);
    setShareTarget({
      title: idea.title,
      text: `💡 Ideja za mali projekt: ${idea.title}\n${idea.description}\n\nPronađi još ideja u aplikaciji 3dea:`
    });
  };

  const handleShareApp = () => {
    vibrate(10);
    setShareTarget({
      title: '3dea',
      text: 'Pogledaj 3dea – aplikaciju koja ti jednim dodirom daje 3 optimistične ideje za male projekte (fitnes, dom, putovanja, druženje…). Isprobaj:'
    });
  };

  const currentIdeas = useMemo(
    () =>
      state.currentBatch
        .map((id) => IDEAS_BY_ID[id])
        .filter((idea): idea is NonNullable<typeof idea> => Boolean(idea)),
    [state.currentBatch]
  );

  const nowIdeas = useMemo(
    () =>
      Object.values(state.entries)
        .filter((e) => e.status === 'now')
        .sort((a, b) => b.updatedAt - a.updatedAt)
        .map((e) => IDEAS_BY_ID[e.ideaId])
        .filter((idea): idea is NonNullable<typeof idea> => Boolean(idea)),
    [state.entries]
  );

  const doneIdeas = useMemo(
    () =>
      Object.values(state.entries)
        .filter((e) => e.status === 'done')
        .sort((a, b) => (b.completedAt ?? b.updatedAt) - (a.completedAt ?? a.updatedAt))
        .map((e) => IDEAS_BY_ID[e.ideaId])
        .filter((idea): idea is NonNullable<typeof idea> => Boolean(idea)),
    [state.entries]
  );

  const laterIdeas = useMemo(
    () =>
      Object.values(state.entries)
        .filter((e) => e.status === 'later')
        .sort((a, b) => b.updatedAt - a.updatedAt)
        .map((e) => IDEAS_BY_ID[e.ideaId])
        .filter((idea): idea is NonNullable<typeof idea> => Boolean(idea)),
    [state.entries]
  );

  const isAllSelected = state.selectedCategories.length === 0;

  return (
    <div className="app-shell">
      <div className="bg-vignette" aria-hidden="true" />

      <header className="app-header">
        <div className="brand">
          <img
            src={`${import.meta.env.BASE_URL}icon-192.png`}
            alt="3dea ikona"
            className="brand-icon"
            width={34}
            height={34}
          />
          <div className="brand-text">
            <h1 className="brand-title">3dea</h1>
          </div>
        </div>

        <div className="header-actions">
          {doneIdeas.length > 0 && (
            <button
              type="button"
              className="header-stat"
              onClick={() => {
                setActiveTab('now');
                setShowDone(true);
              }}
              aria-label={`Ostvareno ideja: ${doneIdeas.length}`}
            >
              <Sparkles size={14} aria-hidden="true" />
              <span>{doneIdeas.length} ostvareno</span>
            </button>
          )}
          <button
            id="share-app-btn"
            type="button"
            className="header-share-btn"
            onClick={handleShareApp}
            aria-label="Podijeli aplikaciju"
            title="Podijeli aplikaciju"
          >
            <Share2 size={18} aria-hidden="true" />
          </button>
        </div>
      </header>

      <main className="app-main">
        {activeTab === 'generate' && (
          <section className="tab-view" aria-label="Generiranje ideja">
            {/* Category filter chips */}
            <div className="chips-scroll" role="group" aria-label="Filtriraj područja ideja">
              <button
                type="button"
                className={`chip ${isAllSelected ? 'is-selected' : ''}`}
                onClick={() => handleToggleCategory('all')}
                aria-pressed={isAllSelected}
              >
                Sve
              </button>
              {CATEGORIES.map((cat) => {
                const selected = state.selectedCategories.includes(cat.id);
                return (
                  <button
                    key={cat.id}
                    type="button"
                    className={`chip ${selected ? 'is-selected' : ''}`}
                    onClick={() => handleToggleCategory(cat.id)}
                    aria-pressed={selected}
                  >
                    <CategoryIcon category={cat.id} size={13} />
                    <span>{cat.shortLabel}</span>
                  </button>
                );
              })}
            </div>

            {/* Central Tesla bulb hero card */}
            <section className={`hero-card ${currentIdeas.length > 0 ? 'is-compact' : ''}`}>
              <TeslaBulbButton
                isBursting={isBursting}
                hasGenerated={state.totalGenerated > 0}
                onTrigger={handleGenerate}
              />
            </section>

            {/* Generated 3 ideas */}
            {currentIdeas.length > 0 ? (
              <div className="ideas-list" aria-live="polite">
                {currentIdeas.map((idea, index) => (
                  <IdeaCard
                    key={`${state.totalGenerated}-${idea.id}`}
                    idea={idea}
                    variant="generated"
                    index={index}
                    onActionNow={handleSaveNow}
                    onActionLater={handleSaveLater}
                    onActionReject={handleReject}
                    onShare={handleShareIdea}
                  />
                ))}
              </div>
            ) : (
              state.totalGenerated > 0 && (
                <div className="empty-inline">
                  <p>Sve tri ideje su riješene. Dodirni žarulju za novu rundu eksperimenata!</p>
                </div>
              )
            )}
          </section>
        )}

        {activeTab === 'now' && (
          <section className="tab-view" aria-label="Ideje koje pokušavaš sada">
            <div className="section-header">
              <h2 className="section-title">Sada</h2>
              <p className="section-subtitle">
                Mali projekti na kojima radiš — kad ih ostvariš, označi ih kvačicom.
              </p>
            </div>

            {nowIdeas.length > 0 ? (
              <div className="ideas-list">
                {nowIdeas.map((idea) => (
                  <IdeaCard
                    key={idea.id}
                    idea={idea}
                    variant="now"
                    onComplete={handleComplete}
                    onActionLater={handleSaveLater}
                    onRemove={handleRemoveEntry}
                    onShare={handleShareIdea}
                  />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-icon">
                  <Zap size={26} aria-hidden="true" />
                </div>
                <h3>Trenutno nema aktivnih ideja</h3>
                <p>Upali žarulju i odaberi jednu malu iskru koju ćeš isprobati već danas.</p>
                <button
                  type="button"
                  className="primary-pill-btn"
                  onClick={() => setActiveTab('generate')}
                >
                  Generiraj ideje
                </button>
              </div>
            )}

            {doneIdeas.length > 0 && (
              <div className="done-section">
                <button
                  type="button"
                  className="done-toggle"
                  onClick={() => setShowDone((prev) => !prev)}
                  aria-expanded={showDone}
                >
                  <span className="done-toggle-left">
                    <Sparkles size={16} aria-hidden="true" />
                    <span>Ostvareno</span>
                    <span className="done-count">{doneIdeas.length}</span>
                  </span>
                  {showDone ? (
                    <ChevronUp size={18} aria-hidden="true" />
                  ) : (
                    <ChevronDown size={18} aria-hidden="true" />
                  )}
                </button>

                {showDone && (
                  <div className="ideas-list done-list">
                    {doneIdeas.map((idea) => (
                      <IdeaCard
                        key={idea.id}
                        idea={idea}
                        variant="done"
                        onRestore={handleRestoreNow}
                        onRemove={handleRemoveEntry}
                        onShare={handleShareIdea}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}
          </section>
        )}

        {activeTab === 'later' && (
          <section className="tab-view" aria-label="Ideje spremljene za kasnije">
            <div className="section-header">
              <h2 className="section-title">Kasnije</h2>
              <p className="section-subtitle">
                Tvoja mala riznica inspiracije kad uhvatiš pravi trenutak.
              </p>
            </div>

            {laterIdeas.length > 0 ? (
              <div className="ideas-list">
                {laterIdeas.map((idea) => (
                  <IdeaCard
                    key={idea.id}
                    idea={idea}
                    variant="later"
                    onActionNow={handleSaveNow}
                    onRemove={handleRemoveEntry}
                    onShare={handleShareIdea}
                  />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-icon">
                  <Bookmark size={26} aria-hidden="true" />
                </div>
                <h3>Lista za kasnije je prazna</h3>
                <p>Spremi ideje koje ti se sviđaju i vrati im se kad budeš spreman.</p>
                <button
                  type="button"
                  className="primary-pill-btn"
                  onClick={() => setActiveTab('generate')}
                >
                  Generiraj ideje
                </button>
              </div>
            )}
          </section>
        )}
      </main>

      <ShareSheet
        open={Boolean(shareTarget)}
        onClose={() => setShareTarget(null)}
        title={shareTarget?.title ?? '3dea'}
        text={shareTarget?.text ?? ''}
        url={appUrl}
        onCopied={() => showToast('Kopirano!')}
      />

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}

      <BottomNav
        activeTab={activeTab}
        onChange={setActiveTab}
        nowCount={nowIdeas.length}
        laterCount={laterIdeas.length}
      />
    </div>
  );
};

export default App;
