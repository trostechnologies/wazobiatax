/**
 * "Voice Mode" (Settings > Language & Voice) is the master switch for the
 * app's voice features (Ledger's Voice Entry, File Tax Return's Voice Add,
 * Test Voice playback). Persisted locally per device — there's no backend
 * preferences endpoint.
 */

const STORAGE_KEY = 'wazobiatax.voiceModeEnabled';

export function getVoiceModeEnabled(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'true';
  } catch (err) {
    console.error('Failed to read voice mode preference:', err);
    return false;
  }
}

export function setVoiceModeEnabled(enabled: boolean) {
  try {
    localStorage.setItem(STORAGE_KEY, String(enabled));
  } catch (err) {
    console.error('Failed to save voice mode preference:', err);
  }
}
