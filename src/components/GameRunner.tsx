import { ArrowLeft, Check, Clock3, Eye, Pause, Play, Repeat2, RotateCcw, SkipForward, Target, Trophy } from 'lucide-react';
import { FormEvent, KeyboardEvent, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import type { GameDefinition, GameItem } from '../game/types';
import { answerTokens, buildAnswerIndex, normalizeAnswer, shuffleItems } from '../game/matcher';
import { MapPanel } from './MapPanel';
import { PlanetMini, SciencePanel } from './SciencePanel';

type GameRunnerProps = {
  game: GameDefinition;
  initialReversed?: boolean;
  initialVariantId?: string;
  onReverseChange?: (reversed: boolean) => void;
  onVariantChange?: (variantId?: string) => void;
  onBack: () => void;
};

type EndState = 'won' | 'gave-up' | 'time';
type RunState = 'ready' | 'running' | 'paused';
type VariantState = {
  choice: string;
  activeId?: string;
};

const RANDOM_VARIANT = 'random';

function secondsFor(game: GameDefinition, count: number) {
  return Math.max(45, count * game.secondsPerItem);
}

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  return `${minutes}:${rest.toString().padStart(2, '0')}`;
}

function progressText(done: number, total: number) {
  return `${done}/${total}`;
}

function randomVariantId(game: GameDefinition) {
  if (!game.variants?.length) {
    return undefined;
  }
  return game.variants[Math.floor(Math.random() * game.variants.length)]?.id;
}

function variantStateFor(game: GameDefinition, variantId?: string): VariantState {
  if (variantId && game.variants?.some((variant) => variant.id === variantId)) {
    return {
      choice: variantId,
      activeId: variantId,
    };
  }
  return {
    choice: RANDOM_VARIANT,
    activeId: randomVariantId(game),
  };
}

function itemsForGame(game: GameDefinition, variantId?: string) {
  return game.variants?.find((variant) => variant.id === variantId)?.items ?? game.items;
}

function prepareItems(game: GameDefinition, items: GameItem[]) {
  return game.variants?.length ? items : shuffleItems(items);
}

function isVisualPinpointGame(game: GameDefinition) {
  return ['map', 'periodic', 'solar', 'anatomy'].includes(game.visual);
}

function visualSurfaceName(game: GameDefinition) {
  if (game.visual === 'periodic') {
    return 'periodic table';
  }
  if (game.visual === 'solar') {
    return 'diagram';
  }
  if (game.visual === 'anatomy') {
    return 'body map';
  }
  if (game.visual === 'image') {
    return 'image';
  }
  return 'map';
}

function visualReverseGame(game: GameDefinition): GameDefinition {
  return {
    ...game,
    title: `Reverse ${game.title}`,
    description: `Given the ${game.answerLabel.toLowerCase()}, click the correct spot on the ${visualSurfaceName(game)}.`,
    mode: 'prompt',
    promptLabel: game.answerLabel,
    answerLabel: game.visual === 'image' ? 'Image' : 'Map point',
    inputPlaceholder: `Click the ${visualSurfaceName(game)}`,
    items: game.items.map((item) => ({
      ...item,
      prompt: item.answer,
      map:
        item.map?.point && (item.map.numericCode || item.map.featureName)
          ? {
              ...item.map,
              point: false,
            }
          : item.map,
    })),
  };
}

function textReverseGame(game: GameDefinition): GameDefinition {
  if (!game.reverse) {
    return game;
  }
  return {
    ...game,
    title: game.reverse.title,
    description: game.reverse.description,
    promptLabel: game.reverse.promptLabel,
    answerLabel: game.reverse.answerLabel,
    inputPlaceholder: game.reverse.inputPlaceholder,
    items: game.reverse.items,
  };
}

export function GameRunner({ game, initialReversed = false, initialVariantId, onReverseChange, onVariantChange, onBack }: GameRunnerProps) {
  const canReverseByClick = isVisualPinpointGame(game) || game.clickReverse === true;
  const canReverse = canReverseByClick || Boolean(game.reverse);
  const [isReversed, setIsReversed] = useState(initialReversed && canReverse);
  const [variantState, setVariantState] = useState<VariantState>(() => variantStateFor(game, initialVariantId));
  const playGame = useMemo<GameDefinition>(() => {
    if (!isReversed) {
      return game;
    }

    if (canReverseByClick) {
      return visualReverseGame(game);
    }

    return textReverseGame(game);
  }, [canReverseByClick, game, isReversed]);
  const playItems = useMemo(() => itemsForGame(playGame, variantState.activeId), [playGame, variantState.activeId]);
  const [sessionItems, setSessionItems] = useState<GameItem[]>(() => prepareItems(playGame, playItems));
  const [solvedIds, setSolvedIds] = useState<Set<string>>(() => new Set());
  const [input, setInput] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(() => secondsFor(playGame, playItems.length));
  const [endState, setEndState] = useState<EndState | null>(null);
  useEffect(() => {
    if (!endState) return;
    const label = endState === 'won' ? 'Drill won' : endState === 'time' ? 'Timer expired' : 'Answers revealed';
    window.dispatchEvent(new CustomEvent('arcade:feature',{detail:label}));
  }, [endState]);
  const [runState, setRunState] = useState<RunState>('ready');
  const [lastSolvedId, setLastSolvedId] = useState<string | undefined>(undefined);
  const inputRef = useRef<HTMLInputElement>(null);
  const statusAnchorRef = useRef<HTMLDivElement>(null);
  const hasScrolledOnStart = useRef(false);
  const deferredInput = useDeferredValue(input);

  const solvedCount = solvedIds.size;
  const total = sessionItems.length;
  const activeItem = playGame.mode === 'prompt' ? sessionItems[currentIndex] : undefined;
  const missedItems = useMemo(() => sessionItems.filter((item) => !solvedIds.has(item.id)), [sessionItems, solvedIds]);
  const answerIndex = useMemo(() => buildAnswerIndex(sessionItems), [sessionItems]);

  useEffect(() => {
    const nextReversed = initialReversed && canReverse;
    const sourceGame = nextReversed ? (canReverseByClick ? visualReverseGame(game) : textReverseGame(game)) : game;
    const nextVariantState = variantStateFor(sourceGame, initialVariantId);
    const nextItems = itemsForGame(sourceGame, nextVariantState.activeId);
    window.scrollTo({ top: 0, behavior: 'auto' });
    setIsReversed(nextReversed);
    setVariantState(nextVariantState);
    setSessionItems(prepareItems(sourceGame, nextItems));
    setSolvedIds(new Set());
    setInput('');
    setCurrentIndex(0);
    setSecondsLeft(secondsFor(sourceGame, nextItems.length));
    setEndState(null);
    setRunState('ready');
    setLastSolvedId(undefined);
    hasScrolledOnStart.current = false;
  }, [canReverse, canReverseByClick, game, initialReversed, initialVariantId]);

  useEffect(() => {
    if (runState !== 'running' || hasScrolledOnStart.current) {
      return;
    }
    hasScrolledOnStart.current = true;
    window.setTimeout(() => {
      scrollStatusIntoView();
    }, 0);
  }, [runState]);

  useEffect(() => {
    if (endState || runState !== 'running' || solvedCount === total) {
      return undefined;
    }
    const timer = window.setInterval(() => {
      setSecondsLeft((value) => {
        if (value <= 1) {
          window.clearInterval(timer);
          setEndState('time');
          return 0;
        }
        return value - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [endState, runState, solvedCount, total]);

  useEffect(() => {
    if (total > 0 && solvedCount === total && !endState) {
      setEndState('won');
    }
  }, [endState, solvedCount, total]);

  useEffect(() => {
    inputRef.current?.focus();
  }, [game.id, currentIndex, endState, runState]);

  useEffect(() => {
    if (!deferredInput || endState || runState !== 'running') {
      return undefined;
    }
    const handle = window.setTimeout(() => {
      checkAnswer(deferredInput);
    }, 0);
    return () => window.clearTimeout(handle);
  }, [answerIndex, activeItem, deferredInput, endState, runState, solvedIds]);

  function reset(items = playItems, nextRunState: RunState = 'ready', sourceGame = playGame) {
    const nextItems = prepareItems(sourceGame, items);
    setSessionItems(nextItems);
    setSolvedIds(new Set());
    setInput('');
    setCurrentIndex(0);
    setSecondsLeft(secondsFor(sourceGame, nextItems.length));
    setEndState(null);
    setRunState(nextRunState);
    setLastSolvedId(undefined);
    hasScrolledOnStart.current = false;
    if (nextRunState === 'running') {
      window.setTimeout(scrollStatusIntoView, 50);
      window.setTimeout(scrollStatusIntoView, 250);
    }
  }

  function resetVariant(nextState: VariantState, nextRunState: RunState = 'ready', sourceGame = playGame) {
    const nextItems = itemsForGame(sourceGame, nextState.activeId);
    setVariantState(nextState);
    reset(nextItems, nextRunState, sourceGame);
  }

  function replay() {
    if (variantState.choice === RANDOM_VARIANT && playGame.variants?.length) {
      const nextState = variantStateFor(playGame);
      resetVariant(nextState, 'running');
      return;
    }
    reset(playItems, 'running');
  }

  function onVariantSelect(value: string) {
    const nextState =
      value === RANDOM_VARIANT
        ? variantStateFor(playGame)
        : {
            choice: value,
            activeId: value,
          };
    resetVariant(nextState);
    onVariantChange?.(value === RANDOM_VARIANT ? undefined : value);
  }

  function revealRandomVariantChoice() {
    if (!playGame.variants?.length) {
      return;
    }
    if (variantState.choice !== RANDOM_VARIANT || !variantState.activeId) {
      return;
    }
    onVariantChange?.(variantState.activeId);
    setVariantState({ ...variantState, choice: variantState.activeId });
  }

  function retryMissed() {
    if (playGame.visual === 'map') {
      const firstMissed = sessionItems.findIndex((item) => !solvedIds.has(item.id));
      setInput('');
      setCurrentIndex(firstMissed === -1 ? 0 : firstMissed);
      setSecondsLeft(secondsFor(playGame, missedItems.length));
      setEndState(null);
      setRunState('running');
      setLastSolvedId(undefined);
      hasScrolledOnStart.current = false;
      window.setTimeout(scrollStatusIntoView, 50);
      window.setTimeout(scrollStatusIntoView, 250);
      return;
    }

    reset(missedItems, 'running');
  }

  function advanceFrom(index: number, solved: Set<string>) {
    const firstOpen = sessionItems.findIndex((item, itemIndex) => itemIndex > index && !solved.has(item.id));
    if (firstOpen !== -1) {
      setCurrentIndex(firstOpen);
      return;
    }
    const wrappedOpen = sessionItems.findIndex((item) => !solved.has(item.id));
    if (wrappedOpen !== -1) {
      setCurrentIndex(wrappedOpen);
    }
  }

  function solveItem(item: GameItem) {
    const nextSolved = new Set(solvedIds);
    nextSolved.add(item.id);
    setSolvedIds(nextSolved);
    setLastSolvedId(item.id);
    setInput('');
    if (playGame.mode === 'prompt') {
      advanceFrom(currentIndex, nextSolved);
    }
  }

  function checkAnswer(value: string) {
    if (endState || runState !== 'running') {
      return;
    }

    const normalized = normalizeAnswer(value);
    if (!normalized) {
      return;
    }

    if (playGame.mode === 'prompt' && activeItem && answerTokens(activeItem).includes(normalized)) {
      solveItem(activeItem);
      return;
    }

    if (playGame.mode === 'list') {
      const match = answerIndex.get(normalized);
      if (match && !solvedIds.has(match.id)) {
        const nextSolved = new Set(solvedIds);
        let solvedAny = false;
        for (const item of sessionItems) {
          if (!nextSolved.has(item.id) && answerTokens(item).includes(normalized)) {
            nextSolved.add(item.id);
            solvedAny = true;
          }
        }
        if (solvedAny) {
          setSolvedIds(nextSolved);
          setLastSolvedId(match.id);
          setInput('');
        }
      }
    }
  }

  function onInput(value: string) {
    setInput(value);
  }

  function skip() {
    if (!activeItem || endState || runState !== 'running') {
      return;
    }
    advanceFrom(currentIndex, solvedIds);
  }

  function previous() {
    if (endState || runState !== 'running' || playGame.mode !== 'prompt') {
      return;
    }
    for (let index = currentIndex - 1; index >= 0; index -= 1) {
      if (!solvedIds.has(sessionItems[index].id)) {
        setCurrentIndex(index);
        return;
      }
    }
  }

  function selectBoardItem(item: GameItem) {
    if (endState || playGame.mode !== 'prompt' || solvedIds.has(item.id)) {
      return;
    }
    const nextIndex = sessionItems.findIndex((candidate) => candidate.id === item.id);
    if (nextIndex === -1) {
      return;
    }
    setCurrentIndex(nextIndex);
    setInput('');
    window.setTimeout(() => inputRef.current?.focus(), 0);
  }

  function selectVisualItem(item: GameItem) {
    if (!isClickReverse || endState || runState !== 'running' || solvedIds.has(item.id) || item.id !== activeItem?.id) {
      return;
    }
    solveItem(item);
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (isClickReverse) {
      skip();
      return;
    }
    if (playGame.mode === 'prompt' && !normalizeAnswer(input)) {
      skip();
      return;
    }
    checkAnswer(input);
  }

  function onInputKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter' && isClickReverse) {
      event.preventDefault();
      skip();
      return;
    }
    if (event.key === 'Enter' && playGame.mode === 'prompt' && !normalizeAnswer(input)) {
      event.preventDefault();
      skip();
    }
  }

  const isOver = Boolean(endState);
  const reveal = endState === 'gave-up' || endState === 'time';
  const isClickReverse = isReversed && canReverseByClick;
  const showAnswerBoard = !['map', 'periodic'].includes(playGame.visual);
  const isImageReverse = isClickReverse && playGame.visual === 'image';
  const onBoardSelect = isImageReverse ? selectVisualItem : !isClickReverse && playGame.mode === 'prompt' ? selectBoardItem : undefined;
  const controlDisabled = isOver || runState !== 'running';
  const inputDisabled = controlDisabled;
  const inputValue = isClickReverse ? activeItem?.prompt ?? '' : input;
  const runButtonLabel = runState === 'ready' ? 'Start game' : runState === 'paused' ? 'Resume' : 'Pause';
  const endTitle = endState === 'won' ? 'Clean set' : endState === 'time' ? 'Time' : 'Revealed';
  const endDescription = endState === 'won' ? 'Every answer landed.' : `${missedItems.length} answer${missedItems.length === 1 ? '' : 's'} left.`;
  const showMapZoomControl = playGame.subcategory === 'World';
  const scoreBox = (
    <div className="score-box">
      <div>
        <Clock3 size={17} />
        <strong>{formatTime(secondsLeft)}</strong>
      </div>
      <div>
        <Target size={17} />
        <strong>{progressText(solvedCount, total)}</strong>
      </div>
    </div>
  );

  function scrollStatusIntoView() {
    const target = statusAnchorRef.current ?? document.querySelector<HTMLElement>('.play-status-anchor');
    if (!target) {
      return;
    }
    window.scrollTo({
      top: Math.max(0, target.getBoundingClientRect().top + window.scrollY - 8),
      behavior: 'auto',
    });
  }

  function toggleRunState() {
    const label = runState === 'ready' ? 'Drill started' : runState === 'running' ? 'Drill paused' : 'Drill resumed';
    window.dispatchEvent(new CustomEvent('arcade:feature',{detail:label}));
    const shouldScroll = runState !== 'running';
    if (runState === 'ready') {
      revealRandomVariantChoice();
    }
    setRunState((value) => (value === 'running' ? 'paused' : 'running'));
    if (shouldScroll) {
      window.setTimeout(scrollStatusIntoView, 50);
      window.setTimeout(scrollStatusIntoView, 250);
    }
  }

  function toggleReverseMode() {
    if (!canReverse) {
      return;
    }
    const nextReversed = !isReversed;
    const nextGame = nextReversed ? (canReverseByClick ? visualReverseGame(game) : textReverseGame(game)) : game;
    const nextVariantState = variantStateFor(nextGame, variantState.choice === RANDOM_VARIANT ? undefined : variantState.activeId);
    setIsReversed(nextReversed);
    onReverseChange?.(nextReversed);
    resetVariant(nextVariantState, runState === 'running' ? 'running' : 'ready', nextGame);
  }

  return (
    <main className="game-shell">
      <div className="game-topbar">
        <button className="ghost-button" type="button" onClick={onBack}>
          <ArrowLeft size={18} />
          Games
        </button>
        <div className="game-meta">
          <span>{game.category}</span>
          <span>{game.subcategory}</span>
          <span>{game.collection}</span>
        </div>
      </div>

      <section className={['map', 'periodic', 'anatomy'].includes(playGame.visual) ? 'play-layout map-only' : 'play-layout'}>
        <div className="play-main">
          <div className="game-header">
            <div>
              <h1>{playGame.title}</h1>
              <p>{playGame.description}</p>
            </div>
            {playGame.variants?.length ? (
              <label className="variant-picker">
                <span>{playGame.variantLabel ?? 'Set'}</span>
                <select value={variantState.choice} onChange={(event) => onVariantSelect(event.target.value)} data-testid="variant-select">
                  <option value={RANDOM_VARIANT}>Random</option>
                  {playGame.variants.map((variant) => (
                    <option key={variant.id} value={variant.id}>
                      {variant.name}
                    </option>
                  ))}
                </select>
              </label>
            ) : null}
          </div>

          {playGame.mode === 'prompt' && !isClickReverse ? (
            <div className="prompt-card">
              {playGame.visual === 'image' && activeItem?.imageUrl ? (
                <img className={playGame.collection === 'Flags' ? 'prompt-image flag-image' : 'prompt-image'} src={activeItem.imageUrl} alt="" />
              ) : playGame.visual === 'solar' && activeItem && !isClickReverse ? (
                <span className="prompt-planet-preview">
                  <PlanetMini name={activeItem.answer} />
                </span>
              ) : null}
              <span className="eyebrow">{playGame.promptLabel}</span>
              {playGame.visual !== 'solar' && playGame.visual !== 'image' ? <div className="prompt-text">{activeItem?.prompt}</div> : null}
            </div>
          ) : null}

          <div className="play-status-anchor" ref={statusAnchorRef}>
            {isOver ? (
              <div className="answer-row end-row">
                {scoreBox}
                <div className={endState === 'won' ? 'end-score won' : 'end-score'}>
                  <div className="end-score-copy">
                    {endState === 'won' ? <Trophy size={20} /> : <Eye size={20} />}
                    <div>
                      <strong>{endTitle}</strong>
                      <span>{endDescription}</span>
                    </div>
                  </div>
                  <div className="end-score-actions">
                    <button type="button" onClick={replay} data-testid="replay-button">
                      <RotateCcw size={16} />
                      Replay
                    </button>
                    {missedItems.length > 0 ? (
                      <button type="button" onClick={retryMissed} data-testid="retry-missed-button">
                        <Target size={16} />
                        Retry missed
                      </button>
                    ) : null}
                  </div>
                </div>
              </div>
            ) : (
              <form className="answer-row" onSubmit={onSubmit}>
                <input
                  ref={inputRef}
                  value={inputValue}
                  onChange={(event) => onInput(event.target.value)}
                  onKeyDown={onInputKeyDown}
                  placeholder={runState === 'ready' ? 'Press start' : runState === 'paused' ? 'Paused' : playGame.inputPlaceholder}
                  disabled={inputDisabled}
                  readOnly={isClickReverse}
                  aria-label={playGame.answerLabel}
                  autoComplete="off"
                  autoCorrect="off"
                  spellCheck={false}
                  data-testid="answer-input"
                />
                {playGame.mode === 'prompt' ? (
                  <>
                    <button className="icon-button" type="button" onClick={previous} disabled={controlDisabled} title="Previous" data-testid="previous-button">
                      <ArrowLeft size={18} />
                    </button>
                    <button className="icon-button" type="button" onClick={skip} disabled={controlDisabled} title="Skip" data-testid="skip-button">
                      <SkipForward size={18} />
                    </button>
                  </>
                ) : null}
                {scoreBox}
                {canReverse ? (
                  <button className={isReversed ? 'secondary-button active' : 'secondary-button'} type="button" onClick={toggleReverseMode} data-testid="reverse-button">
                    <Repeat2 size={17} />
                    {isReversed ? 'Normal' : 'Reverse'}
                  </button>
                ) : null}
                <button className="secondary-button" type="button" onClick={toggleRunState} disabled={isOver} data-testid="pause-button">
                  {runState === 'running' ? <Pause size={17} /> : <Play size={17} />}
                  {runButtonLabel}
                </button>
                <button className="danger-button" type="button" onClick={() => setEndState('gave-up')} disabled={isOver} data-testid="give-up-button">
                  <Eye size={17} />
                  Give up
                </button>
              </form>
            )}
          </div>

          {playGame.visual === 'map' ? (
            <div>
              <MapPanel
                items={sessionItems}
                solvedIds={solvedIds}
                activeId={isClickReverse ? undefined : activeItem?.id}
                clickTargetId={isClickReverse ? activeItem?.id : undefined}
                priorityId={lastSolvedId}
                reveal={reveal}
                defaultRegion={playGame.subcategory}
                showZoomControl={showMapZoomControl}
                onSelectItem={isClickReverse ? selectVisualItem : undefined}
              />
            </div>
          ) : null}

          {playGame.visual === 'solar' || playGame.visual === 'periodic' || playGame.visual === 'anatomy' ? (
            <SciencePanel
              visual={playGame.visual}
              items={sessionItems}
              solvedIds={solvedIds}
              activeId={isClickReverse ? undefined : activeItem?.id}
              reveal={reveal}
              onSelectItem={isClickReverse ? selectVisualItem : undefined}
            />
          ) : null}

          {showAnswerBoard ? (
            <AnswerBoard
              game={playGame}
              sessionItems={sessionItems}
              solvedIds={solvedIds}
              activeItem={isClickReverse ? undefined : activeItem}
              reveal={reveal}
              isClickReverse={isClickReverse}
              solvedCount={solvedCount}
              total={total}
              onSelectItem={!isOver ? onBoardSelect : undefined}
            />
          ) : null}
        </div>
      </section>
    </main>
  );
}

function AnswerBoard({
  game,
  sessionItems,
  solvedIds,
  activeItem,
  reveal,
  isClickReverse,
  solvedCount,
  total,
  onSelectItem,
}: {
  game: GameDefinition;
  sessionItems: GameItem[];
  solvedIds: Set<string>;
  activeItem?: GameItem;
  reveal: boolean;
  isClickReverse: boolean;
  solvedCount: number;
  total: number;
  onSelectItem?: (item: GameItem) => void;
}) {
  const boardItems = useMemo(() => {
    if (isClickReverse && game.visual === 'image') {
      return shuffleItems(sessionItems);
    }
    if (game.visual !== 'anatomy') {
      return sessionItems;
    }
    return [...sessionItems].sort((first, second) => {
      const firstY = first.science?.y ?? 0;
      const secondY = second.science?.y ?? 0;
      const firstX = first.science?.x ?? 0;
      const secondX = second.science?.x ?? 0;
      return firstY - secondY || firstX - secondX || first.answer.localeCompare(second.answer);
    });
  }, [game.visual, isClickReverse, sessionItems]);

  return (
    <section className="answer-board">
      <div className="board-title">
        <span>{game.answerLabel}</span>
        <strong>{progressText(solvedCount, total)}</strong>
      </div>
      <div className="answer-list">
        {boardItems.map((item, index) => {
          const solved = solvedIds.has(item.id);
          const missed = reveal && !solved;
          const active = item.id === activeItem?.id;
          const selectable = Boolean(onSelectItem && !solved && !reveal);
          const className = ['answer-row-card', solved ? 'solved' : missed ? 'missed' : active ? 'active' : '', selectable ? 'selectable' : '']
            .filter(Boolean)
            .join(' ');
          return (
            <button
              key={item.id}
              className={className}
              type="button"
              onClick={selectable ? () => onSelectItem?.(item) : undefined}
              disabled={!selectable}
              aria-label={selectable ? `${isClickReverse ? 'Select image' : 'Jump to question'} ${index + 1}` : undefined}
              title={solved || reveal ? item.answer : undefined}
            >
              {game.visual === 'solar' ? (
                <span className="prompt-mini planet-mini">
                  <PlanetMini name={item.answer} />
                </span>
              ) : item.imageUrl ? (
                <span className="prompt-mini image-mini">
                  <img src={item.imageUrl} alt="" />
                </span>
              ) : (
                <span className="prompt-mini">{isClickReverse && !solved && !reveal ? `#${index + 1}` : item.prompt}</span>
              )}
              <strong title={solved || reveal ? item.answer : undefined}>{solved || reveal ? item.answer : ''}</strong>
              {solved ? <Check size={14} /> : null}
            </button>
          );
        })}
      </div>
    </section>
  );
}
