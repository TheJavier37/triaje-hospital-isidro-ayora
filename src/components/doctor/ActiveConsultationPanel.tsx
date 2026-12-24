import type { Patient } from '../../types/triage';

interface ActiveConsultationPanelProps {
    patient: Patient | null;
    onFinishConsultation: () => void;
}

const ESI_COLORS: Record<number, string> = {
    1: 'bg-rose-500/20 text-rose-400 border-rose-500/40',
    2: 'bg-orange-500/20 text-orange-400 border-orange-500/40',
    3: 'bg-amber-500/20 text-amber-400 border-amber-500/40',
    4: 'bg-sky-500/20 text-sky-400 border-sky-500/40',
    5: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40',
};

export function ActiveConsultationPanel({
    patient,
    onFinishConsultation,
    }: ActiveConsultationPanelProps) {
    if (!patient) {
        return (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center space-y-2">
            <p className="text-xs font-mono uppercase tracking-wider text-slate-500">
            Box de Atención Clínica — Disponible
            </p>
            <p className="text-sm text-slate-400">
            No hay ningún paciente en consulta activa. Selecciona{' '}
            <span className="text-teal-400 font-semibold">"Pasar a Box"</span> en la
            bandeja de pacientes derivados por Enfermería.
            </p>
        </div>
        );
    }

    const { vitalSigns } = patient;
    const esiClass =
        ESI_COLORS[patient.esiLevel] ?? 'bg-slate-800 text-slate-300 border-slate-700';

    return (
        <div className="bg-slate-900 border border-teal-500/30 rounded-2xl p-6 shadow-xl space-y-5">
        {/* Encabezado */}
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
            <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
                <span className="text-xs font-mono uppercase tracking-wider text-teal-400">
                En Consulta Activa
                </span>
            </div>
            <h3 className="text-xl font-bold text-slate-50">{patient.fullName}</h3>
            <p className="text-xs text-slate-400 font-mono mt-0.5">
                Cédula: {patient.id} · Edad: {patient.age} años · Score:{' '}
                <span className="text-slate-200 font-semibold">{patient.priorityScore}</span>
            </p>
            </div>

            <span
            className={`px-3 py-1 rounded-full text-xs font-mono font-bold border ${esiClass}`}
            >
            ESI {patient.esiLevel}
            </span>
        </div>

        {/* Signos Vitales */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3">
            <p className="text-[11px] font-mono text-slate-400">Frec. Cardíaca</p>
            <p className="text-lg font-bold text-slate-100 mt-0.5">
                {vitalSigns.heartRate}{' '}
                <span className="text-xs font-normal text-slate-500">bpm</span>
            </p>
            </div>

            <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3">
            <p className="text-[11px] font-mono text-slate-400">Saturación SpO2</p>
            <p className="text-lg font-bold text-slate-100 mt-0.5">
                {vitalSigns.saturation}
                <span className="text-xs font-normal text-slate-500">%</span>
            </p>
            </div>

            <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3">
            <p className="text-[11px] font-mono text-slate-400">Presión Arterial</p>
            <p className="text-lg font-bold text-slate-100 mt-0.5">
                {vitalSigns.systolicBP}/{vitalSigns.diastolicBP}{' '}
                <span className="text-xs font-normal text-slate-500">mmHg</span>
            </p>
            </div>

            <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3">
            <p className="text-[11px] font-mono text-slate-400">Temperatura</p>
            <p className="text-lg font-bold text-slate-100 mt-0.5">
                {vitalSigns.temperature}{' '}
                <span className="text-xs font-normal text-slate-500">°C</span>
            </p>
            </div>

            <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3">
            <p className="text-[11px] font-mono text-slate-400">Frec. Respiratoria</p>
            <p className="text-lg font-bold text-slate-100 mt-0.5">
                {vitalSigns.respiratoryRate}{' '}
                <span className="text-xs font-normal text-slate-500">rpm</span>
            </p>
            </div>
        </div>

        {/* Acción de cierre */}
        <div className="flex justify-end pt-2">
            <button
            type="button"
            onClick={onFinishConsultation}
            className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs px-4 py-2 rounded-xl transition shadow-lg shadow-emerald-500/20 active:scale-95"
            >
            Finalizar Consulta y Liberar Box
            </button>
        </div>
        </div>
    );
}