/**
 * There is no backend endpoint for tax-education progress, so completion is
 * tracked locally per device: a video counts as completed once the user has
 * actually opened and played it (not before). Local to this device only.
 */

const STORAGE_KEY = 'wazobiatax.completedEducationVideoIds';

export function getCompletedVideoIds(): Set<number> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set();
    return new Set(JSON.parse(raw));
  } catch (err) {
    console.error('Failed to read education progress:', err);
    return new Set();
  }
}

export function markVideoCompleted(id: number) {
  try {
    const ids = getCompletedVideoIds();
    ids.add(id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...ids]));
  } catch (err) {
    console.error('Failed to save education progress:', err);
  }
}
