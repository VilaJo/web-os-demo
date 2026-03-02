export const APP_BRAND = {
    name: 'Orbit Office OS',
    shortName: 'Orbit',
    assistantName: 'Franck',
    tagline: 'Workspace Intelligence',
    logoPath: '/logo-marion.png',
    storagePrefix: 'orbit',
};

export const storageKey = (suffix: string): string => `${APP_BRAND.storagePrefix}_${suffix}`;
