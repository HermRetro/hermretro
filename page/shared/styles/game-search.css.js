export const GAME_SEARCH_CSS = `
.cs-game-filters select, .cs-game-search { background: var(--ui-bg-secondary); border: 1px solid var(--ui-stroke-secondary); border-radius: 6px; color: var(--ui-text-primary); font: inherit; font-size: 13px; height: 34px; min-width: 0; padding: 0 10px; }
.cs-game-filters select { cursor: pointer; max-width: 100%; }
.cs-game-filters select:hover, .cs-game-search:hover { border-color: var(--ui-text-tertiary); }
.cs-game-filters select:focus-visible, .cs-game-search:focus-within { border-color: var(--ui-accent); outline: 1px solid var(--ui-accent); }
.cs-game-search { align-items: center; color: var(--ui-text-tertiary); cursor: text; display: flex; gap: 8px; }
.cs-game-search input { background: transparent; border: 0; color: var(--ui-text-primary); flex: 1; font: inherit; height: 100%; min-width: 0; outline: none; padding: 0; }
.cs-game-search input::placeholder { color: var(--ui-text-tertiary); }
`
