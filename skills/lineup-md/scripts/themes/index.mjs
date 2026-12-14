// Theme registry. To add a theme: copy a theme file, give it a new id,
// import it here, and add the id to the "theme" enum in both schema files.

import touchline from './touchline.mjs';
import programme from './programme.mjs';
import chalkboard from './chalkboard.mjs';
import blueprint from './blueprint.mjs';
import scorebook from './scorebook.mjs';

export const THEMES = Object.fromEntries([touchline, programme, chalkboard, blueprint, scorebook].map((t) => [t.id, t]));
export const THEME_IDS = Object.keys(THEMES);
export const DEFAULT_THEME = 'touchline';
