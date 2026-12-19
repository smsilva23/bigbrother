/**
 * Rig the draw here.
 *
 * These are weights, not percentages. Equal numbers mean equal odds.
 * Example: plus 3, miss 1 → 75% / 25%.
 *
 * A tag URL can override the odds:
 *   ?plus=3&miss=1
 *
 * Preview one result:
 *   ?force=plus
 *   ?force=miss
 */
window.STAR_LOCK_ODDS = {
  plus: 1,
  miss: 1,
};
