// Filled in at build time from the newest entry of CHANGELOG.md (see vite.config.js).
/* global __APP_RELEASE__ */
export const release = typeof __APP_RELEASE__ !== 'undefined' ? __APP_RELEASE__ : { version: 'dev', date: '', notes: [] };
