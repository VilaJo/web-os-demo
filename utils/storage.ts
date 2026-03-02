import { storageKey } from '../config/branding';

const legacyKey = (suffix: string) => `marion_${suffix}`;

export const getScopedStorage = (suffix: string): string | null => {
    const current = localStorage.getItem(storageKey(suffix));
    if (current != null) return current;
    return localStorage.getItem(legacyKey(suffix));
};

export const setScopedStorage = (suffix: string, value: string): void => {
    localStorage.setItem(storageKey(suffix), value);
};

export const removeScopedStorage = (suffix: string): void => {
    localStorage.removeItem(storageKey(suffix));
    localStorage.removeItem(legacyKey(suffix));
};
