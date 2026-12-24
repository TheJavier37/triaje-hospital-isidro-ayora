import type { ReactNode } from 'react';
import type { Patient, ReorderAlert } from '../types/triage';
import { QueueView } from '../components/dashboard/QueueView';
import { AlertBanner } from '../components/common/AlertBanner';

interface NurseDashboardProps {
    sortedWaitingQueue: Patient[];
    attendedCount: number;
    alerts: ReorderAlert[];
    averageWaitTimeMinutes: number;
    onAttendNext: () => void;
    onOpenRegisterModal: () => void;
    onEditVitals: (patient: Patient) => void;
    onClearAlerts: () => void;
    telemetrySlot?: ReactNode;
}

export function NurseDashboard({
    sortedWaitingQueue,
    attendedCount,
    alerts,
    averageWaitTimeMinutes,
    onAttendNext,
    onOpenRegisterModal,
    onEditVitals,
    onClearAlerts,
    telemetrySlot,
    }: NurseDashboardProps) {
    return (
        <div className="max-w-7xl mx-auto p-4 md:p-6 space-y-6">
        {/* Encabezado de la Estación de Enfermería / Triaje */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
            <div className="flex items-center gap-2">
                <span
                className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shrink-0"
                aria-hidden="true"
                />
                <span className="text-[11px] font-mono font-bold text-cyan-300 tracking-widest uppercase">
                Estación de Ingreso y Triaje • Control Clínico
                </span>
            </div>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-50 mt-0.5">
                Recepción y Monitoreo{' '}
                <span className="text-cyan-300 font-semibold text-lg">| Triaje Max-Heap</span>
            </h2>
            </div>

            <button
            type="button"
            onClick={onOpenRegisterModal}
            aria-label="Abrir formulario para registrar nuevo paciente"
            className="w-full md:w-auto justify-center bg-cyan-500 hover:bg-cyan-400 active:scale-95 text-slate-950 font-mono font-bold text-xs uppercase tracking-wider px-4 py-2.5 rounded-lg transition-all duration-200 shadow-lg shadow-cyan-500/20 focus:outline-none focus:ring-2 focus:ring-cyan-300 flex items-center gap-2 cursor-pointer"
            >
            <span className="text-base leading-none" aria-hidden="true">
                +
            </span>
            <span>Registrar Paciente</span>
            </button>
        </div>

        {/* Banner de Métricas del Sistema (Jerarquía 60-30-10) */}
        <section
            aria-label="Indicadores clave del sistema de triaje"
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
            {/* Métrico 1: En Espera */}
            <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 shadow-md flex justify-between items-center gap-3">
            <div>
                <span className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider block">
                En Espera (Max-Heap)
                </span>
                <div className="text-3xl font-mono font-black text-slate-50 mt-1 tabular-nums">
                {sortedWaitingQueue.length}
                </div>
            </div>
            <div className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center font-mono text-xs font-bold text-cyan-300 shrink-0 whitespace-nowrap">
                O(log n)
            </div>
            </div>

            {/* Métrico 2: Tiempo Promedio */}
            <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 shadow-md flex justify-between items-center gap-3">
            <div>
                <span className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider block">
                Tiempo Promedio de Espera
                </span>
                <div className="text-3xl font-mono font-black text-amber-300 mt-1 tabular-nums">
                {averageWaitTimeMinutes}{' '}
                <span className="text-xs font-sans font-normal text-slate-300">min</span>
                </div>
            </div>
            <div
                aria-hidden="true"
                className="w-10 h-10 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center text-amber-300 font-mono text-sm shrink-0"
            >
                ⏱
            </div>
            </div>

            {/* Métrico 3: Atendidos */}
            <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 shadow-md flex justify-between items-center gap-3">
            <div>
                <span className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider block">
                Atendidos (Lista Enlazada)
                </span>
                <div className="text-3xl font-mono font-black text-emerald-300 mt-1 tabular-nums">
                {attendedCount}
                </div>
            </div>
            <div className="w-10 h-10 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center font-mono text-xs font-bold text-emerald-300 shrink-0">
                O(1)
            </div>
            </div>
        </section>

        {/* Banner de Alertas Críticas */}
        <AlertBanner alerts={alerts} onClear={onClearAlerts} />

        {/* Barra de Control de Telemetría en Tiempo Real */}
        {telemetrySlot && <div>{telemetrySlot}</div>}

        {/* Tablero de Prioridad Max-Heap (Vista ordenada con MergeSort) */}
        <QueueView
            queue={sortedWaitingQueue}
            onAttendNext={onAttendNext}
            onUpdateVitals={onEditVitals}
        />
        </div>
    );
}