import type { Patient } from '../../types/triage';

interface SystemMetricsPanelProps {
    waitingQueue: Patient[];
    attendedCount: number;
    averageWaitTimeMinutes: number;
}

const ESI_META: { level: number; label: string; barClass: string; textClass: string }[] = [
    { level: 1, label: 'ESI 1 (Resucitación)', barClass: 'bg-rose-500', textClass: 'text-rose-400' },
    { level: 2, label: 'ESI 2 (Emergencia)', barClass: 'bg-orange-500', textClass: 'text-orange-400' },
    { level: 3, label: 'ESI 3 (Urgente)', barClass: 'bg-amber-500', textClass: 'text-amber-400' },
    { level: 4, label: 'ESI 4 (Menos Urgente)', barClass: 'bg-sky-500', textClass: 'text-sky-400' },
    { level: 5, label: 'ESI 5 (No Urgente)', barClass: 'bg-emerald-500', textClass: 'text-emerald-400' },
    ];

    export function SystemMetricsPanel({
    waitingQueue,
    attendedCount,
    averageWaitTimeMinutes,
    }: SystemMetricsPanelProps) {
    const totalWaiting = waitingQueue.length;
    const criticalCount = waitingQueue.filter((p) => p.esiLevel <= 2).length;

    return (
        <div className="space-y-4">
        {/* Tarjetas de KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
            <p className="text-xs font-mono text-slate-400">En Cola (Max-Heap)</p>
            <p className="text-3xl font-bold text-teal-400 mt-1 font-mono">{totalWaiting}</p>
            <p className="text-[11px] text-slate-500 mt-1">Priorización O(log n)</p>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
            <p className="text-xs font-mono text-slate-400">Pacientes Críticos (ESI 1–2)</p>
            <p className="text-3xl font-bold text-rose-400 mt-1 font-mono">{criticalCount}</p>
            <p className="text-[11px] text-slate-500 mt-1">Atención prioritaria inmediata</p>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
            <p className="text-xs font-mono text-slate-400">Atendidos (Lista Enlazada)</p>
            <p className="text-3xl font-bold text-indigo-400 mt-1 font-mono">{attendedCount}</p>
            <p className="text-[11px] text-slate-500 mt-1">Registro histórico O(1)</p>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
            <p className="text-xs font-mono text-slate-400">Espera Promedio</p>
            <p className="text-3xl font-bold text-slate-100 mt-1 font-mono">
                {averageWaitTimeMinutes.toFixed(1)}
                <span className="text-sm font-normal text-slate-400 ml-1">min</span>
            </p>
            <p className="text-[11px] text-slate-500 mt-1">Promedio global en sala</p>
            </div>
        </div>

        {/* Distribución por nivel ESI */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-100">
                Distribución Actual por Nivel ESI
            </h3>
            <span className="text-xs font-mono text-slate-500">
                Total en cola: {totalWaiting}
            </span>
            </div>

            <div className="space-y-2.5">
            {ESI_META.map(({ level, label, barClass, textClass }) => {
                const count = waitingQueue.filter((p) => p.esiLevel === level).length;
                const pct = totalWaiting > 0 ? Math.round((count / totalWaiting) * 100) : 0;

                return (
                <div key={level} className="space-y-1">
                    <div className="flex justify-between text-xs">
                    <span className={`font-mono font-semibold ${textClass}`}>{label}</span>
                    <span className="font-mono text-slate-400">
                        {count} ({pct}%)
                    </span>
                    </div>
                    <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                    <div
                        className={`h-full ${barClass} transition-all duration-300`}
                        style={{ width: `${pct}%` }}
                    />
                    </div>
                </div>
                );
            })}
            </div>
        </div>
        </div>
    );
}