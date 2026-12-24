// src/views/DoctorDashboard.tsx

import type { Patient, ReorderAlert } from '../types/triage';
import { AlertBanner } from '../components/common/AlertBanner';
import { ActiveConsultationPanel } from '../components/doctor/ActiveConsultationPanel';

export interface DerivedPatientRecord {
    patient: Patient;
    derivedAt: Date;
}

interface DoctorDashboardProps {
    derivedPatients: DerivedPatientRecord[];
    activePatient: Patient | null;
    alerts: ReorderAlert[];
    onSelectForConsultation: (patient: Patient) => void;
    onFinishConsultation: () => void;
    onClearAlerts: () => void;
}

const ESI_BADGE_STYLES: Record<number, string> = {
    1: 'bg-rose-500/20 text-rose-400 border-rose-500/40',
    2: 'bg-orange-500/20 text-orange-400 border-orange-500/40',
    3: 'bg-amber-500/20 text-amber-400 border-amber-500/40',
    4: 'bg-sky-500/20 text-sky-400 border-sky-500/40',
    5: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40',
};

export function DoctorDashboard({
    derivedPatients,
    activePatient,
    alerts,
    onSelectForConsultation,
    onFinishConsultation,
    onClearAlerts,
}: DoctorDashboardProps) {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Encabezado */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
            <h2 className="text-2xl font-bold text-slate-50">Estación Médica de Urgencias</h2>
            <p className="text-xs text-slate-400 mt-0.5">
                Recepción exclusiva de pacientes derivados desde Enfermería de Triaje
            </p>
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono">
            <span className="text-slate-400">Pendientes por recibir:</span>
            <span className="text-teal-400 font-bold">{derivedPatients.length}</span>
            </div>
        </div>

        {/* Alertas dinámicas de retriaje */}
        <AlertBanner alerts={alerts} onClear={onClearAlerts} />

        {/* Panel de paciente actualmente en consulta */}
        <ActiveConsultationPanel
            patient={activePatient}
            onFinishConsultation={onFinishConsultation}
        />

        {/* Bandeja de pacientes derivados desde Enfermería */}
        <section className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
                <h3 className="text-base font-bold text-slate-100">
                Bandeja de Pacientes Derivados por Enfermería
                </h3>
                <p className="text-xs text-slate-400">
                Pacientes ya priorizados y despachados desde la estación de triaje
                </p>
            </div>
            <span className="text-xs font-mono text-teal-400 bg-teal-500/10 border border-teal-500/20 px-2.5 py-1 rounded-full">
                {derivedPatients.length} en espera de box
            </span>
            </div>

            {derivedPatients.length === 0 ? (
            <div className="py-10 text-center space-y-1">
                <p className="text-sm text-slate-400">
                No hay pacientes derivados pendientes en este momento.
                </p>
                <p className="text-xs text-slate-500">
                Cuando Enfermería atienda al siguiente paciente en la cola Max-Heap, aparecerá
                aquí automáticamente.
                </p>
            </div>
            ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {derivedPatients.map(({ patient, derivedAt }) => {
                const esiClass =
                    ESI_BADGE_STYLES[patient.esiLevel] ??
                    'bg-slate-800 text-slate-300 border-slate-700';

                return (
                    <div
                    key={`${patient.id}-${derivedAt.getTime()}`}
                    className="bg-slate-950/70 border border-slate-800 hover:border-teal-500/40 rounded-xl p-4 flex flex-col justify-between gap-4 transition"
                    >
                    <div className="space-y-3">
                        <div className="flex items-start justify-between gap-2">
                        <div>
                            <h4 className="text-sm font-bold text-slate-100">
                            {patient.fullName}
                            </h4>
                            <p className="text-[11px] font-mono text-slate-400">
                            Cédula: {patient.id} · {patient.age} años · Score:{' '}
                            <span className="text-slate-200 font-semibold">
                                {patient.priorityScore}
                            </span>
                            </p>
                        </div>
                        <span
                            className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold border shrink-0 ${esiClass}`}
                        >
                            ESI {patient.esiLevel}
                        </span>
                        </div>

                        {/* Resumen de signos vitales */}
                        <div className="grid grid-cols-3 gap-2 text-[11px] font-mono">
                        <div className="bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5">
                            <span className="text-slate-500 block">FC</span>
                            <span className="text-slate-200 font-semibold">
                            {patient.vitalSigns.heartRate} bpm
                            </span>
                        </div>
                        <div className="bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5">
                            <span className="text-slate-500 block">SpO2</span>
                            <span className="text-slate-200 font-semibold">
                            {patient.vitalSigns.saturation}%
                            </span>
                        </div>
                        <div className="bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5">
                            <span className="text-slate-500 block">PA</span>
                            <span className="text-slate-200 font-semibold">
                            {patient.vitalSigns.systolicBP}/{patient.vitalSigns.diastolicBP}
                            </span>
                        </div>
                        </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-800/80">
                        <span className="text-[11px] font-mono text-slate-500">
                        Derivado:{' '}
                        {derivedAt.toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                            second: '2-digit',
                        })}
                        </span>

                        <button
                        type="button"
                        disabled={activePatient !== null}
                        onClick={() => onSelectForConsultation(patient)}
                        className="px-3.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer bg-teal-500 hover:bg-teal-400 text-slate-950 disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed"
                        >
                        {activePatient !== null ? 'Box ocupado' : 'Pasar a Box'}
                        </button>
                    </div>
                    </div>
                );
                })}
            </div>
            )}
        </section>
        </div>
    );
}