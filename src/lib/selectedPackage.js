/**
 * Client-Side Package Selection Handoff Store.
 *
 * Bridges `#programs` package selection with the upcoming Application / Contact
 * section (`#contact`) without duplicating package definitions or introducing
 * premature backend/state-library dependencies.
 *
 * Future `#contact` form integration contract:
 * 1. On mount, call `readSelectedPackage()` to prefill service & package fields.
 * 2. Subscribe via `subscribeSelectedPackage(callback)` to update live if the
 *    visitor returns to `#programs` and selects a different package.
 * 3. Call `clearSelectedPackage()` after a real form submission succeeds.
 */

export const SELECTED_PACKAGE_STORAGE_KEY = 'coach_rise_selected_package_v1';
export const SELECTED_PACKAGE_EVENT = 'coach-rise:package-selected';

export function readSelectedPackage() {
  if (typeof window === 'undefined') return null;

  try {
    const raw = window.sessionStorage.getItem(SELECTED_PACKAGE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.serviceId || !parsed.packageId) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveSelectedPackage(payload) {
  if (typeof window === 'undefined' || !payload) return;

  try {
    window.sessionStorage.setItem(
      SELECTED_PACKAGE_STORAGE_KEY,
      JSON.stringify(payload)
    );
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }

  window.dispatchEvent(
    new CustomEvent(SELECTED_PACKAGE_EVENT, { detail: payload })
  );
}

export function clearSelectedPackage() {
  if (typeof window === 'undefined') return;

  try {
    window.sessionStorage.removeItem(SELECTED_PACKAGE_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }

  window.dispatchEvent(
    new CustomEvent(SELECTED_PACKAGE_EVENT, { detail: null })
  );
}

export function subscribeSelectedPackage(callback) {
  if (typeof window === 'undefined') return () => {};

  function handleSelectionChange(event) {
    callback(event.detail ?? null);
  }

  window.addEventListener(SELECTED_PACKAGE_EVENT, handleSelectionChange);
  return () => {
    window.removeEventListener(SELECTED_PACKAGE_EVENT, handleSelectionChange);
  };
}
