import type { ReactNode } from 'react';
import type { Patient } from '../types/triage';
import { HistoryTable } from '../components/dashboard/HistoryTable';
import { SystemMetricsPanel } from '../components/admin/SystemMetricsPanel';
import { StaffTable } from '../components/admin/StaffTable';

interface AdminDashboardProps {
    waitingQueue: Patient[];
    history: { patient: Patient; attendedAt: Date }[];
    averageWaitTimeMinutes: number;
    telemetrySlot?: ReactNode;
}

export function AdminDashboard({
    waitingQueue,
    history,
    averageWaitTimeMinutes,
    telemetrySlot,
    }: AdminDashboardProps) {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Encabezado */}
        <div>
            <h2 className="text-2xl font-bold text-slate-50">
            Panel de Administración y Auditoría
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
            Supervisión del motor de telemetría, métricas del Max-Heap y trazabilidad de la
            Lista Enlazada
            </p>
        </div>

        {/* Control de Telemetría (Web Worker) */}
        {telemetrySlot && <div>{telemetrySlot}</div>}

        {/* KPIs y Distribución ESI */}
        <SystemMetricsPanel
            waitingQueue={waitingQueue}
            attendedCount={history.length}
            averageWaitTimeMinutes={averageWaitTimeMinutes}
        />

        {/* Personal de Guardia */}
        <StaffTable />

        {/* Auditoría del Historial de Atendidos */}
        <HistoryTable history={history} />
        </div>
    );
}