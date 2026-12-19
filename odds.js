/**
 * Rig the draw here.
 *
 * These are weights, not percentages. Equal numbers mean equal odds.
 * Example: plus 5, minus 2, miss 3 → 50% / 20% / 30%.
 *
 * A tag URL can override the odds:
 *   ?plus=5&minus=2&miss=3
 *
 * Preview one result:
 *   ?force=plus
 *   ?force=minus
 *   ?force=miss
 */
window.STAR_LOCK_ODDS = {
  plus: 1,
  minus: 1,
  miss: 1,
};
