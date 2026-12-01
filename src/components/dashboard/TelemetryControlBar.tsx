import React from 'react';
import type { TelemetryReadingEvent } from '../../types/telemetry';

interface TelemetryControlBarProps {
    isRunning: boolean;
    intervalMs: number;
    ticksCount: number;
    lastEvent: TelemetryReadingEvent | null;
    activeMonitors: number;
    onToggle: () => void;
    onChangeInterval: (ms: number) => void;
    onTriggerCrisis: () => void;
    }

export const TelemetryControlBar: React.FC<TelemetryControlBarProps> = ({
    isRunning,
    intervalMs,
    ticksCount,
    lastEvent,
    activeMonitors,
    onToggle,
    onChangeInterval,
    onTriggerCrisis,
    }) => {
    return (
        <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-3.5 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3 font-mono text-xs">
        {/* Estado del Web Worker */}
        <div className="flex items-center gap-3">
            <span className="relative flex h-2.5 w-2.5">
            {isRunning && (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            )}
            <span
                className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                isRunning ? 'bg-emerald-500' : 'bg-slate-600'
                }`}
            />
            </span>

            <div>
            <span className="text-slate-200 font-bold uppercase tracking-wider">
                Telemetría Web Worker
            </span>
            <span className="block text-[10px] text-slate-400">
                Monitores: {activeMonitors} • Lecturas: {ticksCount}
                {lastEvent && (
                <>
                    {' '}• Último:{' '}
                    <strong className={lastEvent.isAcuteCrisis ? 'text-red-400' : 'text-cyan-400'}>
                    {lastEvent.patientName} (IS: {lastEvent.shockIndex})
                    </strong>
                </>
                )}
            </span>
            </div>
        </div>

        {/* Controles */}
        <div className="flex flex-wrap items-center gap-2">
            <select
            value={intervalMs}
            onChange={(e) => onChangeInterval(Number(e.target.value))}
            className="bg-slate-950 border border-slate-700 text-slate-300 rounded-lg px-2.5 py-1.5 outline-none focus:border-cyan-500"
            >
            <option value={1500}>Rápido (1.5s)</option>
            <option value={3000}>Normal (3s)</option>
            <option value={5000}>Lento (5s)</option>
            </select>

            <button
            onClick={onTriggerCrisis}
            disabled={activeMonitors === 0}
            className="px-3 py-1.5 rounded-lg border border-red-500/40 bg-red-950/30 text-red-400 hover:bg-red-950/60 disabled:opacity-40 transition font-semibold"
            >
            Simular Crisis
            </button>

            <button
            onClick={onToggle}
            disabled={activeMonitors === 0}
            className={`px-3.5 py-1.5 rounded-lg font-bold transition border disabled:opacity-40 ${
                isRunning
                ? 'bg-amber-950/40 text-amber-300 border-amber-500/40 hover:bg-amber-950/70'
                : 'bg-cyan-500/15 text-cyan-300 border-cyan-500/40 hover:bg-cyan-500/25'
            }`}
            >
            {isRunning ? 'Pausar Monitores' : 'Iniciar Telemetría'}
            </button>
        </div>
        </div>
    );
};