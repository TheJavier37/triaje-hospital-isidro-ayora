import { useRole } from '../../context/RoleContext';
import { DEMO_USERS } from '../../types/auth';
import type { UserRole } from '../../types/auth';

const ROLE_CARDS: {
    role: UserRole;
    badge: string;
    buttonLabel: string;
    accentClass: string;
    buttonClass: string;
    features: string[];
    }[] = [
    {
        role: 'enfermeria',
        badge: 'INGRESO Y TRIAJE',
        buttonLabel: 'Ingresar como Enfermería',
        accentClass: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
        buttonClass:
        'bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-cyan-500/20',
        features: [
        'Registro de nuevos pacientes (ESI 1–5)',
        'Actualización dinámica de signos vitales',
        'Control del motor de telemetría (Web Worker)',
        'Monitoreo completo de la cola Max-Heap',
        ],
    },
    {
        role: 'medico',
        badge: 'ATENCIÓN CLÍNICA',
        buttonLabel: 'Ingresar como Médico',
        accentClass: 'text-teal-400 bg-teal-500/10 border-teal-500/20',
        buttonClass:
        'bg-teal-500 hover:bg-teal-400 text-slate-950 shadow-teal-500/20',
        features: [
        'Box de consulta activa (extractMax)',
        'Llamado directo al paciente más crítico',
        'Alertas hemodinámicas en tiempo real',
        'Alta y envío automático al historial',
        ],
    },
    {
        role: 'admin',
        badge: 'GESTIÓN Y AUDITORÍA',
        buttonLabel: 'Ingresar como Administrador',
        accentClass: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
        buttonClass:
        'bg-indigo-500 hover:bg-indigo-400 text-white shadow-indigo-500/20',
        features: [
        'Métricas globales y distribución por nivel ESI',
        'Auditoría completa del historial (Lista Enlazada)',
        'Supervisión de personal y turnos de urgencias',
        'Control del motor de telemetría (Web Worker)',
        ],
    },
    ];

    export function RoleSelectorView() {
    const { loginAs } = useRole();

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-6">
        <div className="max-w-6xl w-full space-y-8">
            {/* Encabezado */}
            <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-cyan-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                SISTEMA DE TRIAJE AUTOMATIZADO — v2.1
            </div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-50">
                Hospital Isidro Ayora{' '}
                <span className="text-cyan-400 font-semibold">| Acceso por Rol</span>
            </h1>
            <p className="text-sm text-slate-400 max-w-2xl mx-auto">
                Selecciona un perfil operativo para acceder a su estación de trabajo.
                Los tres roles operan sincronizados en tiempo real sobre la misma cola de
                prioridad y el historial clínico.
            </p>
            </div>

            {/* Tarjetas de Roles */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ROLE_CARDS.map(
                ({ role, badge, buttonLabel, accentClass, buttonClass, features }) => {
                const user = DEMO_USERS[role];
                return (
                    <div
                    key={role}
                    className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl p-6 shadow-xl flex flex-col justify-between transition"
                    >
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                        <span
                            className={`text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full border ${accentClass}`}
                        >
                            {badge}
                        </span>
                        <span className="text-xs font-mono text-slate-500">{user.id}</span>
                        </div>

                        <div>
                        <h2 className="text-xl font-bold text-slate-50">{user.title}</h2>
                        <p className="text-sm text-slate-300 mt-0.5">{user.name}</p>
                        <p className="text-xs text-slate-500 mt-1">{user.area}</p>
                        </div>

                        <ul className="space-y-2 pt-2 border-t border-slate-800">
                        {features.map((feat) => (
                            <li
                            key={feat}
                            className="text-xs text-slate-300 flex items-start gap-2"
                            >
                            <span className="text-cyan-400 mt-0.5">▸</span>
                            <span>{feat}</span>
                            </li>
                        ))}
                        </ul>
                    </div>

                    <button
                        type="button"
                        onClick={() => loginAs(role)}
                        className={`mt-6 w-full font-bold text-sm py-2.5 px-4 rounded-xl transition shadow-lg active:scale-95 cursor-pointer ${buttonClass}`}
                    >
                        {buttonLabel}
                    </button>
                    </div>
                );
                }
            )}
            </div>
        </div>
        </div>
    );
}