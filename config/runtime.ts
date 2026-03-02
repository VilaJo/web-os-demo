const normalizeBool = (value: string | undefined, fallback: boolean) => {
    if (value == null) return fallback;
    return value.toLowerCase() === 'true';
};

export const RUNTIME_FLAGS = {
    demoMode: normalizeBool(import.meta.env.VITE_DEMO_MODE, true),
};
