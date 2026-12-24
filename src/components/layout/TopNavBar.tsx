import { useRole } from '../../context/RoleContext';

interface TopNavBarProps {
    waitingCount: number;
    isTelemetryActive?: boolean;
}

export function TopNavBar({ waitingCount, isTelemetryActive = false }: TopNavBarProps) {
    const { currentUser, switchRole, logout } = useRole();

    if (!currentUser) return null;

    return (
        <header className="sticky top-0 z-30 bg-slate-950/90 backdrop-blur border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-4">
            {/* Identidad del Hospital */}
            <div className="flex items-center gap-3">
            <div>
                <h1 className="text-lg md:text-xl font-bold tracking-tight text-slate-50">
                Hospital Isidro Ayora{' '}
                <span className="text-cyan-400 font-semibold">| Triaje Automatizado</span>
                </h1>
                <p className="text-xs text-slate-400">
                {currentUser.name} ·{' '}
                <span className="text-slate-300">{currentUser.title}</span>
                </p>
            </div>
            </div>

            {/* Controles de Rol y Estado */}
            <div className="flex items-center gap-3 flex-wrap">
            {/* Indicador de Cola y Telemetría */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono">
                <span
                className={`w-2 h-2 rounded-full ${
                    isTelemetryActive ? 'bg-emerald-400 animate-pulse' : 'bg-slate-600'
                }`}
                />
                <span className="text-slate-400">En espera:</span>
                <span className="text-cyan-400 font-bold">{waitingCount}</span>
            </div>

            {/* Selector rápido de 3 Roles */}
            <div className="flex items-center bg-slate-900 border border-slate-800 rounded-xl p-1">
                <button
                type="button"
                onClick={() => switchRole('enfermeria')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                    currentUser.role === 'enfermeria'
                    ? 'bg-cyan-500 text-slate-950 shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
                >
                Enfermería
                </button>
                <button
                type="button"
                onClick={() => switchRole('medico')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                    currentUser.role === 'medico'
                    ? 'bg-teal-500 text-slate-950 shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
                >
                Médico
                </button>
                <button
                type="button"
                onClick={() => switchRole('admin')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                    currentUser.role === 'admin'
                    ? 'bg-indigo-500 text-white shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
                >
                Admin
                </button>
            </div>

            {/* Botón Salir */}
            <button
                type="button"
                onClick={logout}
                className="text-xs font-semibold text-slate-400 hover:text-rose-400 border border-slate-800 hover:border-rose-500/40 px-3 py-1.5 rounded-xl transition cursor-pointer"
            >
                Salir
            </button>
            </div>
        </div>
        </header>
    );
}