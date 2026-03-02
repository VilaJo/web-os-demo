import { APP_BRAND } from '../config/branding';

type DemoBody = Record<string, any>;

const now = new Date();
const toIso = (offsetHours: number) => new Date(now.getTime() + offsetHours * 3600_000).toISOString();

const demoProjects = [
    {
        id: 'demo-p1',
        name: 'Refonte site vitrine',
        client: 'Atelier Nova',
        phase: 'Production',
        status: 'Active',
        budget: 6500,
        progress: 72,
        dueDate: toIso(120),
        tasks: [
            { id: 't1', title: 'Valider maquettes mobile', completed: false },
            { id: 't2', title: 'Livrer page pricing', completed: true },
        ],
    },
    {
        id: 'demo-p2',
        name: 'Campagne Q2',
        client: 'Maison Lumen',
        phase: 'Discovery',
        status: 'En cours',
        budget: 4200,
        progress: 35,
        dueDate: toIso(240),
        tasks: [{ id: 't3', title: 'Préparer plan média', completed: false }],
    },
];

const demoEvents = [
    {
        id: 'ev-1',
        title: 'Call onboarding prospect',
        start: toIso(2),
        end: toIso(3),
        category: 'Rdv Client',
        location: 'Zoom',
    },
    {
        id: 'ev-2',
        title: 'Créneau facturation',
        start: toIso(5),
        end: toIso(6),
        category: 'Facturation',
    },
    {
        id: 'ev-3',
        title: 'Bloc focus production',
        start: toIso(26),
        end: toIso(28),
        category: 'Deep Work',
    },
];

const demoExpenses = [
    { id: 'ex-1', label: 'Figma', amount: 16, category: 'SaaS', date: toIso(-24) },
    { id: 'ex-2', label: 'Google Workspace', amount: 12, category: 'SaaS', date: toIso(-48) },
];

const demoNotifications = [
    { id: 'n-1', title: 'Nouveau lead', message: 'Lead inbound: Atelier Nova', type: 'sales' },
    { id: 'n-2', title: `${APP_BRAND.assistantName} en ligne`, message: 'Mode demo actif', type: 'ai' },
];

const json = (payload: any, status = 200) =>
    new Response(JSON.stringify(payload), {
        status,
        headers: { 'Content-Type': 'application/json' },
    });

export const resetDemoData = () => {
    if (typeof window !== 'undefined') {
        const keys = Object.keys(localStorage);
        for (const key of keys) {
            if (key.startsWith('orbit_') || key.startsWith('marion_')) {
                localStorage.removeItem(key);
            }
        }
        sessionStorage.removeItem('orbit_token');
        sessionStorage.removeItem('marion_token');
    }
    return true;
};

export const handleDemoRequest = async (url: string, options: RequestInit = {}): Promise<Response | null> => {
    const method = (options.method || 'GET').toUpperCase();
    const path = url.split('?')[0];

    if (!path.startsWith('/api/')) return null;

    if (path === '/api/v1/ai/check-status') {
        return json({
            configured: true,
            provider: 'local',
            cloudAvailable: false,
            localAvailable: true,
            localModel: 'demo-local',
            fallbackEnabled: false,
            localLatencyMs: 12,
        });
    }

    if (path === '/api/v1/projects') return json(demoProjects);
    if (path === '/api/v1/events') return json(demoEvents);
    if (path === '/api/v1/expenses') return json(demoExpenses);
    if (path === '/api/v1/notifications') return json(demoNotifications);
    if (path === '/api/v1/version') return json({ version: '0.1.0-demo', channel: 'demo' });

    if (path === '/api/v1/oauth/google/status') {
        return json({
            connected: false,
            email: null,
            has_refresh: false,
            demo: true,
            message: 'OAuth désactivé en mode démo',
        });
    }

    if (path === '/api/v1/ai/chat' && method === 'POST') {
        return json({
            text: `Mode demo: ${APP_BRAND.assistantName} répond avec un contexte fictif pour la navigation.`,
            tool_calls: [],
            source: 'demo',
        });
    }

    if (path === '/api/v1/auth/check') {
        return json({ authenticated: true, user: { name: 'Demo User', email: 'demo@orbit.local' } });
    }

    if (path === '/api/v1/workspace') {
        return json({
            id: 'demo-workspace',
            name: 'Demo Workspace',
            ownerEmail: 'demo@orbit.local',
            branding: { primaryColor: '#FF7E5F' },
        });
    }

    // Accept any write call in demo mode as a no-op success.
    if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(method)) {
        return json({
            success: true,
            demo: true,
            message: 'Action simulée (mode démo).',
        }, 202);
    }

    // Unknown API endpoint in demo mode.
    return json({
        success: false,
        demo: true,
        error: `Endpoint non mocké: ${method} ${path}`,
    }, 404);
};
