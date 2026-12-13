// Everything this edition keeps on the phone is stored under one prefix, aina:<edition>:, so two editions
// opened on the same phone never mix their progress or settings.
import { site } from './content.js';
export const STORAGE_PREFIX = `aina:${site.id}:`;
export const storageKey = (key) => STORAGE_PREFIX + key;
