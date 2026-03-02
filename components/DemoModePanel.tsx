import React, { useState } from 'react';
import { RotateCcw, PlayCircle } from 'lucide-react';
import { APP_BRAND } from '../config/branding';

interface DemoModePanelProps {
    onReset: () => void;
}

export const DemoModePanel: React.FC<DemoModePanelProps> = ({ onReset }) => {
    const [showGuide, setShowGuide] = useState(false);

    return (
        <div className="mb-4 rounded-2xl border border-orange-200 dark:border-orange-900/50 bg-orange-50/90 dark:bg-orange-950/20 p-4 md:p-5">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <div className="text-xs uppercase tracking-wider font-bold text-orange-700 dark:text-orange-300">
                        Demo Mode
                    </div>
                    <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-100">
                        {APP_BRAND.name} - navigation prospect
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300">
                        Donnees mockees actives. Connexions OAuth, envoi d'emails et actions destructives sont neutralisees.
                    </p>
                    <div className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                        Parcours recommande: 1) Dashboard global 2) Agenda + organisation 3) Assistant IA + productivite
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={() => setShowGuide(v => !v)}
                        className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 px-3 py-2 text-sm font-medium hover:bg-white/70 dark:hover:bg-slate-900/40"
                    >
                        <PlayCircle size={16} />
                        Try Demo
                    </button>
                    <button
                        type="button"
                        onClick={onReset}
                        className="inline-flex items-center gap-2 rounded-xl bg-slate-800 text-white dark:bg-slate-100 dark:text-slate-900 px-3 py-2 text-sm font-medium hover:opacity-90"
                    >
                        <RotateCcw size={16} />
                        Reset Demo Data
                    </button>
                </div>
            </div>
            {showGuide && (
                <div className="mt-4 rounded-xl bg-white/70 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-700 p-3 text-sm text-slate-700 dark:text-slate-300">
                    <p className="font-semibold mb-2">Script de demo (5-7 min)</p>
                    <ol className="list-decimal pl-5 space-y-1">
                        <li>Dashboard: montrer pipeline, finances et alertes prioritaires.</li>
                        <li>Agenda: illustrer la planification et les categories couleur.</li>
                        <li>{APP_BRAND.assistantName}: poser une question business puis montrer la reponse assistee.</li>
                    </ol>
                </div>
            )}
        </div>
    );
};

export default DemoModePanel;
