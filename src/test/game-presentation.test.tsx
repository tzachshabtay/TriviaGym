import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { GameRunner } from '../components/GameRunner';
import { games } from '../data/catalog';

function renderGame(id: string, initialReversed = false) {
  const game = games.find((candidate) => candidate.id === id)!;
  return renderToStaticMarkup(<GameRunner game={game} initialReversed={initialReversed} onBack={() => {}} />);
}

describe('game presentation', () => {
  it('shows the map prompt without bonus text or answer attributes', () => {
    const markup = renderGame('countries-world-prompt');
    expect(markup).toContain('Highlighted map point');
    expect(markup).not.toContain('prompt-detail');
    expect(markup).not.toContain('data-active-answer');
  });

  it('labels unanswered image controls by number', () => {
    const markup = renderGame('dinosaur-images', true);
    expect(markup).toContain('aria-label="Select image 1"');
    expect(markup).not.toContain('aria-label="Jump to ');
    expect(markup).not.toContain('answer-row-card active');
  });

  it('keeps the anatomy answer names off the reverse board', () => {
    const markup = renderGame('bones-pinpoint', true);
    expect(markup).toContain('anatomy-point clickable');
    expect(markup).not.toContain('>Clavicle<');
    expect(markup).not.toContain('data-answer');
  });

  it('keeps the periodic table unlabeled in reverse until the answer is found', () => {
    const markup = renderGame('elements-periodic-table', true);
    expect(markup).toContain('periodic-cell alkali-metal clickable');
    expect(markup).not.toContain('>Lithium<');
    expect(markup).not.toContain('>Li<');
  });
});
